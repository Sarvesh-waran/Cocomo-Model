import { useState, useEffect } from 'react'
import api from '../services/api'
import { useAuth } from '../hooks/useAuth'
import { Spinner, EmptyState, Alert, Badge, Modal, FormInput, FormSelect } from '../components/UI'
import { formatDate } from '../utils/cocomo'
import { Plus, Trash2 } from 'lucide-react'

export default function UsersPage() {
  const { isAdmin } = useAuth()
  const [users,   setUsers]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')
  const [success, setSuccess] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'DEVELOPER' })
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    api.get('/auth/users').then(r => setUsers(r.data)).catch(() => {
      // Fallback if no /users endpoint yet — show empty
      setUsers([])
    }).finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handleCreate = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) { setError('All fields required'); return }
    setSaving(true); setError('')
    try {
      await api.post('/auth/register', form)
      setSuccess('User created'); setShowModal(false); load()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create user')
    } finally { setSaving(false) }
  }

  if (!isAdmin()) {
    return (
      <div className="fade-in">
        <h1 className="page-title">Users</h1>
        <div className="card text-center py-14">
          <div className="text-4xl mb-3">🔒</div>
          <p className="text-gray-500">Admin access required to manage users.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">Manage team members and their roles.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Add User
        </button>
      </div>

      {error   && <Alert type="error"   message={error}   onDismiss={() => setError('')} />}
      {success && <Alert type="success" message={success} onDismiss={() => setSuccess('')} />}

      {/* Role cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { role:'ADMIN',     color:'#7c3aed', icon:'👑', desc:'Full system access' },
          { role:'MANAGER',   color:'#2563eb', icon:'📋', desc:'Create projects & view reports' },
          { role:'DEVELOPER', color:'#059669', icon:'💻', desc:'Submit progress updates' },
        ].map(r => (
          <div key={r.role} className="card text-center">
            <div className="text-3xl mb-2">{r.icon}</div>
            <p className="font-bold text-gray-900">{r.role}</p>
            <p className="text-xs text-gray-400 mt-1">{r.desc}</p>
            <p className="text-2xl font-extrabold mt-2" style={{ color: r.color }}>
              {users.filter(u => u.role === r.role).length}
            </p>
          </div>
        ))}
      </div>

      {loading ? <Spinner /> : users.length === 0 ? (
        <EmptyState icon="👥" title="No users loaded"
          description="User list requires the /api/auth/users endpoint on the backend."
        />
      ) : (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['Name','Email','Role','Joined','Actions'].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-bold text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-semibold text-gray-900">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-500">{u.email}</td>
                    <td className="py-3 px-4"><Badge status={u.role} /></td>
                    <td className="py-3 px-4 text-gray-400">{formatDate(u.createdAt)}</td>
                    <td className="py-3 px-4">
                      <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg border-0 bg-transparent cursor-pointer">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Add New User">
        <form onSubmit={handleCreate} className="space-y-1">
          {error && <div className="mb-4"><Alert type="error" message={error} onDismiss={() => setError('')} /></div>}
          <FormInput label="Full Name *" placeholder="Jane Smith" value={form.name}
            onChange={e => setForm(p=>({...p,name:e.target.value}))} required />
          <FormInput label="Email *" type="email" placeholder="jane@company.com" value={form.email}
            onChange={e => setForm(p=>({...p,email:e.target.value}))} required />
          <FormInput label="Password *" type="password" placeholder="min 8 chars" value={form.password}
            onChange={e => setForm(p=>({...p,password:e.target.value}))} required />
          <FormSelect label="Role" value={form.role}
            onChange={e => setForm(p=>({...p,role:e.target.value}))}
            options={[
              { value:'DEVELOPER', label:'Developer' },
              { value:'MANAGER',   label:'Project Manager' },
              { value:'ADMIN',     label:'Admin' },
            ]}
          />
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? 'Creating…' : 'Create User'}
            </button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
