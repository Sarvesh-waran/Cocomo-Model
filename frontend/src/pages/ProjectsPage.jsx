import { useState, useEffect } from 'react'
import { projectApi, authApi } from '../services/api'
import { useAuth } from '../hooks/useAuth'
import {
  Modal, Spinner, EmptyState, Alert, Badge,
  FormInput, FormSelect, FormTextarea
} from '../components/UI'
import { calcCocomo, formatCurrency, formatDate, TYPE_LABELS } from '../utils/cocomo'
import { Plus, Pencil, Trash2, Eye } from 'lucide-react'

const EMPTY_FORM = { projectName:'', projectType:'ORGANIC', kloc:'', description:'' }

export default function ProjectsPage() {
  const { isManager } = useAuth()
  const [projects, setProjects]     = useState([])
  const [loading,  setLoading]      = useState(true)
  const [error,    setError]        = useState('')
  const [success,  setSuccess]      = useState('')
  const [showModal, setShowModal]   = useState(false)
  const [viewModal, setViewModal]   = useState(null)
  const [editId,   setEditId]       = useState(null)
  const [form,     setForm]         = useState(EMPTY_FORM)
  const [saving,   setSaving]       = useState(false)
  const [deleting, setDeleting]     = useState(null)
  const [users,    setUsers]        = useState([])

  const load = () => {
    setLoading(true)
    Promise.all([projectApi.getAll(), authApi.getUsers()])
      .then(([r, u]) => { 
        setProjects(r.data); 
        setUsers(u.data.filter(usr => usr.role === 'DEVELOPER'));
      })
      .catch(() => setError('Failed to load projects'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const openCreate = () => { setForm(EMPTY_FORM); setEditId(null); setShowModal(true) }
  const openEdit   = p  => {
    setForm({ 
      projectName: p.projectName, 
      projectType: p.projectType, 
      kloc: p.kloc, 
      description: p.description || '',
      assignedDeveloperId: p.assignedDeveloperId || ''
    })
    setEditId(p.id); setShowModal(true)
  }

  const handleSave = async e => {
    e.preventDefault()
    if (!form.projectName || !form.kloc) { setError('Project name and KLOC are required'); return }
    setSaving(true); setError('')
    try {
      if (editId) {
        await projectApi.update(editId, form)
        setSuccess('Project updated successfully')
      } else {
        await projectApi.create(form)
        setSuccess('Project created successfully')
      }
      setShowModal(false); load()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save project')
    } finally { setSaving(false) }
  }

  const handleDelete = async id => {
    if (!window.confirm('Delete this project? This cannot be undone.')) return
    setDeleting(id)
    try {
      await projectApi.delete(id)
      setSuccess('Project deleted'); load()
    } catch { setError('Failed to delete project') }
    finally { setDeleting(null) }
  }

  return (
    <div className="fade-in space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">Manage your software projects and COCOMO estimates.</p>
        </div>
        {isManager() && (
          <button onClick={openCreate} className="btn-primary flex items-center gap-2">
            <Plus size={16} /> New Project
          </button>
        )}
      </div>

      {error   && <Alert type="error"   message={error}   onDismiss={() => setError('')} />}
      {success && <Alert type="success" message={success} onDismiss={() => setSuccess('')} />}

      {loading ? <Spinner /> : projects.length === 0 ? (
        <EmptyState icon="📁" title="No projects yet"
          description="Create your first project to start estimating with COCOMO."
          action={isManager() && <button onClick={openCreate} className="btn-primary">Create Project</button>}
        />
      ) : (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['Project Name','Type','Assigned To','KLOC','Effort (PM)','Est. Cost','Created','Actions'].map(h => (
                    <th key={h} className="py-3.5 px-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {projects.map(p => (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">{p.projectName}</td>
                    <td className="py-3.5 px-4">
                      <span className="badge-info">{TYPE_LABELS[p.projectType] || p.projectType}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      {p.assignedDeveloperName ? (
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500">
                            {p.assignedDeveloperName.charAt(0)}
                          </div>
                          <span className="text-gray-700">{p.assignedDeveloperName}</span>
                        </div>
                      ) : <span className="text-gray-300 italic">Unassigned</span>}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-gray-700">{p.kloc}</td>
                    <td className="py-3.5 px-4 font-bold text-primary-600">{p.estimatedEffort}</td>
                    <td className="py-3.5 px-4 font-bold text-green-600">{formatCurrency(p.estimatedCost)}</td>
                    <td className="py-3.5 px-4 text-gray-400">{formatDate(p.createdAt)}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1">
                        <button onClick={() => setViewModal(p)} className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg border-0 bg-transparent cursor-pointer transition-colors" title="View">
                          <Eye size={15} />
                        </button>
                        {isManager() && (
                          <>
                            <button onClick={() => openEdit(p)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg border-0 bg-transparent cursor-pointer transition-colors" title="Edit">
                              <Pencil size={15} />
                            </button>
                            <button onClick={() => handleDelete(p.id)} disabled={deleting === p.id} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg border-0 bg-transparent cursor-pointer transition-colors" title="Delete">
                              <Trash2 size={15} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editId ? 'Edit Project' : 'New Project'}>
        <form onSubmit={handleSave} className="space-y-1">
          {error && <div className="mb-4"><Alert type="error" message={error} onDismiss={() => setError('')} /></div>}
          <FormInput label="Project Name *" placeholder="e.g. Banking Core System" value={form.projectName}
            onChange={e => setForm(p => ({ ...p, projectName: e.target.value }))} required />
          <FormSelect label="Project Type *" value={form.projectType}
            onChange={e => setForm(p => ({ ...p, projectType: e.target.value }))}
            options={[
              { value:'ORGANIC',       label:'Organic – simple, familiar environment' },
              { value:'SEMI_DETACHED', label:'Semi-Detached – medium complexity' },
              { value:'EMBEDDED',      label:'Embedded – tight constraints, complex' },
            ]}
          />
          <FormInput label="KLOC (Thousands of Lines of Code) *" type="number" min="0.1" step="0.1"
            placeholder="e.g. 32.5" value={form.kloc}
            onChange={e => setForm(p => ({ ...p, kloc: e.target.value }))} required />
          <FormSelect label="Assign Developer" value={form.assignedDeveloperId}
            onChange={e => setForm(p => ({ ...p, assignedDeveloperId: e.target.value }))}
            options={[
              { value:'', label:'Select Developer…' },
              ...users.map(u => ({ value: u.id, label: u.name }))
            ]}
          />
          <FormTextarea label="Description" placeholder="Brief project description…" value={form.description}
            onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />

          {/* Preview estimate */}
          {(() => {
            if (!form.projectType || !form.kloc) return null
            const kVal = parseFloat(form.kloc)
            if (isNaN(kVal) || kVal <= 0) return null
            const preview = calcCocomo(form.projectType, kVal)
            return (
              <div className="bg-primary-50/50 rounded-xl p-4 border border-primary-100/50 my-4">
                <p className="text-xs font-bold text-primary-600 uppercase mb-3 tracking-wider">Estimate Preview</p>
                <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Effort:</span>
                    <span className="font-bold text-gray-900">{preview.effort} PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Time:</span>
                    <span className="font-bold text-gray-900">{preview.devTime} mo</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Team:</span>
                    <span className="font-bold text-gray-900">{preview.teamSize}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Cost:</span>
                    <span className="font-bold text-green-600">{formatCurrency(preview.cost)}</span>
                  </div>
                </div>
              </div>
            )
          })()}

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : (editId ? 'Update Project' : 'Create Project')}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* View Modal */}
      {viewModal && (
        <Modal open={!!viewModal} onClose={() => setViewModal(null)} title="Project Details" size="lg">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Project Name', value: viewModal.projectName },
              { label: 'Project Type', value: TYPE_LABELS[viewModal.projectType] },
              { label: 'KLOC',         value: viewModal.kloc },
              { label: 'Created',      value: formatDate(viewModal.createdAt) },
            ].map(f => (
              <div key={f.label} className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{f.label}</p>
                <p className="font-semibold text-gray-900">{f.value}</p>
              </div>
            ))}
          </div>

          <h3 className="font-bold text-gray-900 mt-6 mb-3">COCOMO Estimates</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label:'Effort',    value:`${viewModal.estimatedEffort} PM`, color:'#4f46e5' },
              { label:'Dev Time',  value:`${viewModal.estimatedTime} mo`,   color:'#0891b2' },
              { label:'Team Size', value:`${viewModal.estimatedTeamSize}`,  color:'#059669' },
              { label:'Est. Cost', value:formatCurrency(viewModal.estimatedCost), color:'#d97706' },
            ].map(r => (
              <div key={r.label} className="rounded-xl p-4 text-center" style={{ background: r.color + '12' }}>
                <p className="text-xl font-extrabold" style={{ color: r.color }}>{r.value}</p>
                <p className="text-xs text-gray-500 mt-1">{r.label}</p>
              </div>
            ))}
          </div>

          {viewModal.description && (
            <div className="mt-5 bg-gray-50 rounded-xl p-4">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Description</p>
              <p className="text-gray-700 text-sm">{viewModal.description}</p>
            </div>
          )}
        </Modal>
      )}
    </div>
  )
}
