import { useState, useEffect } from 'react'
import { progressApi, projectApi } from '../services/api'
import { useAuth } from '../hooks/useAuth.jsx'
import {
  Modal, Spinner, EmptyState, Alert, Badge,
  ProgressBar, DonutRing, FormInput, FormSelect, FormTextarea
} from '../components/UI'
import { formatDate, STATUS_LABELS } from '../utils/cocomo'
import { Plus, Pencil, Trash2 } from 'lucide-react'

const EMPTY_FORM = { projectId:'', progressPercentage:50, hoursWorked:'', status:'ON_TRACK', notes:'' }

export default function ProgressPage() {
  const { user } = useAuth()
  const [progress, setProgress] = useState([])
  const [projects, setProjects] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')
  const [success,  setSuccess]  = useState('')
  const [showModal,setShowModal]= useState(false)
  const [editId,   setEditId]   = useState(null)
  const [form,     setForm]     = useState(EMPTY_FORM)
  const [saving,   setSaving]   = useState(false)
  const [view,     setView]     = useState('cards') // 'cards' | 'table'

  const load = () => {
    setLoading(true)
    Promise.all([progressApi.getAll(), projectApi.getAll()])
      .then(([pr, pj]) => { setProgress(pr.data); setProjects(pj.data) })
      .catch(() => setError('Failed to load data'))
      .finally(() => setLoading(false))
  }
  useEffect(load, [])

  const projectName = id => projects.find(p => p.id == id)?.projectName || `Project #${id}`

  const openCreate = () => { setForm({ ...EMPTY_FORM, projectId: projects[0]?.id || '' }); setEditId(null); setShowModal(true) }
  const openEdit   = p => {
    setForm({ projectId: p.projectId, progressPercentage: p.progressPercentage, hoursWorked: p.hoursWorked, status: p.status, notes: p.notes || '' })
    setEditId(p.id); setShowModal(true)
  }

  const handleSave = async e => {
    e.preventDefault()
    if (!form.projectId) { setError('Please select a project'); return }
    setSaving(true); setError('')
    try {
      if (editId) {
        await progressApi.update(editId, form)
        setSuccess('Progress updated successfully')
      } else {
        await progressApi.submit(form)
        setSuccess('Progress submitted successfully')
      }
      setShowModal(false); load()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save progress')
    } finally { setSaving(false) }
  }

  const handleDelete = async id => {
    if (!window.confirm('Delete this progress update?')) return
    try { await progressApi.delete(id); setSuccess('Deleted'); load() }
    catch { setError('Failed to delete') }
  }

  const statusColor = s => {
    switch ((s||'').toUpperCase()) {
      case 'ON_TRACK':    return '#22c55e'
      case 'DELAYED':     return '#ef4444'
      case 'GOING_AHEAD': return '#3b82f6'
      case 'COMPLETED':   return '#10b981'
      default:            return '#4f46e5'
    }
  }

  return (
    <div className="fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Developer Progress</h1>
          <p className="page-subtitle">Track and submit project development progress updates.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-xl bg-gray-100 p-1">
            {['cards','table'].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition-all border-0 cursor-pointer capitalize ${v===view?'bg-white text-primary-700 shadow-sm':'text-gray-500 bg-transparent'}`}>
                {v}
              </button>
            ))}
          </div>
          <button onClick={openCreate} className="btn-primary flex items-center gap-2">
            <Plus size={16} /> Submit Update
          </button>
        </div>
      </div>

      {error   && <Alert type="error"   message={error}   onDismiss={() => setError('')} />}
      {success && <Alert type="success" message={success} onDismiss={() => setSuccess('')} />}

      {loading ? <Spinner /> : progress.length === 0 ? (
        <EmptyState icon="📊" title="No progress updates yet"
          description="Submit your first progress update to start tracking."
          action={<button onClick={openCreate} className="btn-primary">Submit Update</button>}
        />
      ) : view === 'cards' ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {progress.map(p => (
            <div key={p.id} className="card hover:shadow-md transition-shadow space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold text-gray-900">{p.developerName}</p>
                  <p className="text-xs text-gray-400">{projectName(p.projectId)}</p>
                </div>
                <Badge status={p.status} />
              </div>

              <div className="flex items-center gap-4">
                <DonutRing value={p.progressPercentage} color={statusColor(p.status)} size={72} />
                <div className="flex-1">
                  <ProgressBar value={p.progressPercentage} color={statusColor(p.status)} height={8} />
                  <div className="flex justify-between text-xs text-gray-400 mt-1.5">
                    <span>{p.hoursWorked}h worked</span>
                    <span>{formatDate(p.updateDate)}</span>
                  </div>
                </div>
              </div>

              {p.notes && <p className="text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2 leading-relaxed">{p.notes}</p>}

              <div className="flex gap-2 pt-1">
                <button onClick={() => openEdit(p)} className="flex-1 btn-secondary text-xs py-1.5 flex items-center justify-center gap-1">
                  <Pencil size={12} /> Edit
                </button>
                <button onClick={() => handleDelete(p.id)} className="flex-1 text-xs py-1.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors border-0 bg-transparent cursor-pointer flex items-center justify-center gap-1">
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['Developer','Project','Progress','Hours','Status','Notes','Date','Actions'].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {progress.map(p => (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 px-4 font-semibold text-gray-900">{p.developerName}</td>
                    <td className="py-3 px-4 text-gray-600">{projectName(p.projectId)}</td>
                    <td className="py-3 px-4 min-w-32">
                      <div className="flex items-center gap-2">
                        <ProgressBar value={p.progressPercentage} color={statusColor(p.status)} height={6} />
                        <span className="text-xs font-semibold text-gray-700 w-8">{p.progressPercentage}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{p.hoursWorked}h</td>
                    <td className="py-3 px-4"><Badge status={p.status} /></td>
                    <td className="py-3 px-4 text-gray-400 text-xs max-w-36 truncate">{p.notes || '—'}</td>
                    <td className="py-3 px-4 text-gray-400">{formatDate(p.updateDate)}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(p)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg border-0 bg-transparent cursor-pointer"><Pencil size={14}/></button>
                        <button onClick={() => handleDelete(p.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg border-0 bg-transparent cursor-pointer"><Trash2 size={14}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Submit / Edit Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editId ? 'Edit Progress Update' : 'Submit Progress Update'}>
        <form onSubmit={handleSave} className="space-y-1">
          {error && <div className="mb-4"><Alert type="error" message={error} onDismiss={() => setError('')} /></div>}

          <div className="mb-4">
            <label className="label">Project *</label>
            <select className="input-field cursor-pointer" value={form.projectId}
              onChange={e => setForm(p=>({...p,projectId:e.target.value}))} required>
              <option value="">Select project…</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.projectName}</option>)}
            </select>
          </div>

          <div className="mb-4">
            <label className="label">Progress: {form.progressPercentage}%</label>
            <input type="range" min="0" max="100" value={form.progressPercentage}
              className="w-full accent-indigo-600"
              onChange={e => setForm(p=>({...p,progressPercentage:parseInt(e.target.value)}))} />
            <ProgressBar value={form.progressPercentage} height={8} />
          </div>

          <FormInput label="Hours Worked" type="number" min="0" placeholder="e.g. 120"
            value={form.hoursWorked} onChange={e => setForm(p=>({...p,hoursWorked:e.target.value}))} />

          {/* System Calculated Status Preview */}
          {(() => {
            const project = projects.find(p => p.id == form.projectId)
            if (!project) return null
            
            const pct = form.progressPercentage
            const hours = parseFloat(form.hoursWorked) || 0
            
            let status = 'ON_TRACK'
            let expected = 0
            if (project.estimatedEffort) {
              expected = project.estimatedEffort * 160 * (pct / 100)
              if (pct >= 100) status = 'COMPLETED'
              else if (Math.abs(hours - expected) < 0.1) status = 'ON_TRACK'
              else if (hours < expected) status = 'DELAYED'
              else status = 'GOING_AHEAD'
            }

            return (
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 mb-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">System Status</span>
                  <Badge status={status} />
                </div>
                {project.estimatedEffort && (
                  <div className="space-y-2 py-2 border-t border-b border-gray-100/50">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400 font-medium">Total Project Hours (100%):</span>
                      <span className="text-gray-900 font-bold">{(project.estimatedEffort * 160).toFixed(0)}h</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400 font-medium">Milestone Target ({pct}%):</span>
                      <span className="text-blue-600 font-bold">{expected.toFixed(1)}h</span>
                    </div>
                  </div>
                )}
                <p className="text-[10px] text-gray-400 mt-2 leading-tight">
                  Status is calculated by comparing your actual input ({hours}h) against the milestone target ({expected.toFixed(1)}h).
                </p>
              </div>
            )
          })()}

          <FormTextarea label="Notes" placeholder="Describe what was done, blockers, next steps…"
            value={form.notes} onChange={e => setForm(p=>({...p,notes:e.target.value}))} />

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : (editId ? 'Update' : 'Submit Update')}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
