import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.jsx'
import { Alert, FormInput, FormSelect } from '../components/UI'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login, register } = useAuth()

  const [tab, setTab]       = useState('login')   // 'login' | 'register'
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')

  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [regForm, setRegForm]     = useState({ name:'', email:'', password:'', role:'DEVELOPER' })

  const handleLogin = async e => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      await login(loginForm.email, loginForm.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password')
    } finally { setLoading(false) }
  }

  const handleRegister = async e => {
    e.preventDefault()
    if (!regForm.name || !regForm.email || !regForm.password) {
      setError('All fields are required'); return
    }
    setError(''); setLoading(true)
    try {
      await register(regForm.name, regForm.email, regForm.password, regForm.role)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel – brand */}
      <div className="hidden lg:flex flex-col justify-center px-14 bg-gradient-to-br from-primary-900 to-indigo-700 text-white w-[45%] flex-shrink-0">
        <div className="max-w-sm">
          <div className="text-4xl font-extrabold mb-3">📐 COCOMO<br />Estimator</div>
          <p className="text-indigo-200 text-lg leading-relaxed mb-10">
            The smart way to estimate software development costs using the proven COCOMO model.
          </p>
          {[
            'Accurate effort & cost estimation',
            'Real-time developer progress tracking',
            'Role-based access for teams',
            'Analytics & comparison reports',
          ].map(item => (
            <div key={item} className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-indigo-400 flex items-center justify-center text-xs font-bold flex-shrink-0">✓</div>
              <span className="text-indigo-100 text-sm">{item}</span>
            </div>
          ))}

          {/* Demo credentials */}
          <div className="mt-10 bg-white/10 rounded-xl p-5 border border-white/15">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3">Demo Credentials</p>
            {[
              ['Admin',   'admin@cocomo.com',   'Admin@123'],
              ['Manager', 'manager@cocomo.com', 'Manager@123'],
              ['Alice',   'dev@cocomo.com',     'Dev@123'],
              ['Bob',     'bob@cocomo.com',     'Dev@123'],
            ].map(([role, email, pw]) => (
              <div key={role} className="mb-2 last:mb-0">
                <span className="text-xs text-indigo-300">{role}: </span>
                <button
                  className="text-xs text-white font-mono bg-white/10 px-2 py-0.5 rounded border-0 cursor-pointer hover:bg-white/20"
                  onClick={() => { setTab('login'); setLoginForm({ email, password: pw }) }}
                >
                  {email}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel – form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="card shadow-xl">
            {/* Tabs */}
            <div className="flex rounded-xl bg-gray-100 p-1 mb-7">
              {['login','register'].map(t => (
                <button
                  key={t}
                  onClick={() => { setTab(t); setError('') }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all border-0 cursor-pointer capitalize ${
                    tab === t ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-500 bg-transparent hover:text-gray-700'
                  }`}
                >
                  {t === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              ))}
            </div>

            {error && <div className="mb-5"><Alert type="error" message={error} onDismiss={() => setError('')} /></div>}

            {tab === 'login' ? (
              <form onSubmit={handleLogin}>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Welcome back</h2>
                <p className="text-gray-400 text-sm mb-6">Sign in to your account</p>
                <FormInput
                  label="Email address"
                  type="email"
                  placeholder="you@company.com"
                  value={loginForm.email}
                  onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))}
                  required
                />
                <FormInput
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
                  required
                />
                <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base mt-2">
                  {loading ? 'Signing in…' : 'Sign In →'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister}>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Create account</h2>
                <p className="text-gray-400 text-sm mb-6">Join the COCOMO Estimator platform</p>
                <FormInput
                  label="Full name"
                  placeholder="Jane Smith"
                  value={regForm.name}
                  onChange={e => setRegForm(p => ({ ...p, name: e.target.value }))}
                  required
                />
                <FormInput
                  label="Email address"
                  type="email"
                  placeholder="you@company.com"
                  value={regForm.email}
                  onChange={e => setRegForm(p => ({ ...p, email: e.target.value }))}
                  required
                />
                <FormInput
                  label="Password"
                  type="password"
                  placeholder="min 8 characters"
                  value={regForm.password}
                  onChange={e => setRegForm(p => ({ ...p, password: e.target.value }))}
                  required
                />
                <FormSelect
                  label="Role"
                  value={regForm.role}
                  onChange={e => setRegForm(p => ({ ...p, role: e.target.value }))}
                  options={[
                    { value: 'DEVELOPER', label: 'Developer' },
                    { value: 'MANAGER',   label: 'Project Manager' },
                    { value: 'ADMIN',     label: 'Admin' },
                  ]}
                />
                <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base mt-2">
                  {loading ? 'Creating account…' : 'Create Account →'}
                </button>
              </form>
            )}
          </div>

          <p className="text-center text-xs text-gray-400 mt-5">
            © 2025 COCOMO Estimator · React + Spring Boot + MySQL
          </p>
        </div>
      </div>
    </div>
  )
}
