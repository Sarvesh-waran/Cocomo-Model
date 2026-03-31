// ─── StatCard ────────────────────────────────────────────────────────────────
export function StatCard({ label, value, icon, color = '#4f46e5', trend }) {
  return (
    <div className="stat-card fade-in">
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
        style={{ background: color + '18' }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-extrabold text-gray-900 truncate">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
        {trend && (
          <p className={`text-xs font-semibold mt-0.5 ${trend > 0 ? 'text-green-600' : 'text-red-500'}`}>
            {trend > 0 ? '▲' : '▼'} {Math.abs(trend)}% from last week
          </p>
        )}
      </div>
    </div>
  )
}

// ─── ProgressBar ─────────────────────────────────────────────────────────────
export function ProgressBar({ value, color = '#4f46e5', height = 8, showLabel = false }) {
  return (
    <div>
      {showLabel && (
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progress</span>
          <span className="font-semibold">{value}%</span>
        </div>
      )}
      <div className="w-full bg-gray-100 rounded-full overflow-hidden" style={{ height }}>
        <div
          className="progress-fill h-full rounded-full"
          style={{ width: `${Math.min(value, 100)}%`, background: color }}
        />
      </div>
    </div>
  )
}

// ─── Badge ───────────────────────────────────────────────────────────────────
export function Badge({ status }) {
  const s = (status || '').toUpperCase().replace(/ /g, '_')
  const map = {
    ON_TRACK:  ['bg-green-100 text-green-800',  '● On Track'],
    DELAYED:     ['bg-red-100 text-red-800',      '● Delayed'],
    COMPLETED:   ['bg-green-100 text-green-800',  '● Completed'],
    GOING_AHEAD: ['bg-blue-100 text-blue-800',    '● Going Ahead'],
    ADMIN:     ['bg-purple-100 text-purple-800','Admin'],
    MANAGER:   ['bg-indigo-100 text-indigo-800','Manager'],
    DEVELOPER: ['bg-teal-100 text-teal-800',    'Developer'],
  }
  const [cls, label] = map[s] || ['bg-gray-100 text-gray-700', status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${cls}`}>
      {label}
    </span>
  )
}

// ─── Modal ───────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, size = 'md' }) {
  if (!open) return null
  const widths = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative bg-white rounded-2xl shadow-2xl w-full ${widths[size]} max-h-[90vh] overflow-y-auto fade-in`}>
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 border-0 bg-transparent cursor-pointer text-xl leading-none p-1"
          >✕</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

// ─── LoadingSpinner ───────────────────────────────────────────────────────────
export function Spinner({ size = 24 }) {
  return (
    <div className="flex items-center justify-center py-12">
      <div
        className="border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"
        style={{ width: size, height: size }}
      />
    </div>
  )
}

// ─── EmptyState ──────────────────────────────────────────────────────────────
export function EmptyState({ icon = '📭', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-gray-700 mb-2">{title}</h3>
      <p className="text-gray-400 text-sm max-w-xs mb-6">{description}</p>
      {action}
    </div>
  )
}

// ─── Alert ───────────────────────────────────────────────────────────────────
export function Alert({ type = 'error', message, onDismiss }) {
  if (!message) return null
  const styles = {
    error:   'bg-red-50 border-red-200 text-red-700',
    success: 'bg-green-50 border-green-200 text-green-700',
    info:    'bg-blue-50 border-blue-200 text-blue-700',
  }
  return (
    <div className={`border rounded-xl px-4 py-3 text-sm flex items-center justify-between gap-3 ${styles[type]}`}>
      <span>{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="border-0 bg-transparent cursor-pointer opacity-60 hover:opacity-100">✕</button>
      )}
    </div>
  )
}

// ─── MiniBarChart ─────────────────────────────────────────────────────────────
export function MiniBarChart({ data, color = '#4f46e5', height = 120, label }) {
  const max = Math.max(...data.map(d => d.value), 1)
  return (
    <div className="w-full">
      <div className="flex items-end gap-2" style={{ height }}>
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xs text-gray-500 font-medium">{d.top}</span>
            <div className="w-full bg-gray-100 rounded-t flex items-end" style={{ height: height - 32 }}>
              <div
                className="w-full rounded-t transition-all duration-700"
                style={{
                  height: `${(d.value / max) * 100}%`,
                  background: color,
                  minHeight: d.value ? 4 : 0,
                }}
              />
            </div>
            <span className="text-xs text-gray-400 text-center leading-tight truncate w-full text-center">{d.label}</span>
          </div>
        ))}
      </div>
      {label && <p className="text-center text-xs text-gray-400 mt-2">{label}</p>}
    </div>
  )
}

// ─── DonutRing ────────────────────────────────────────────────────────────────
export function DonutRing({ value, max = 100, color = '#4f46e5', size = 80, label }) {
  const r = 30, cx = 40, cy = 40
  const circ = 2 * Math.PI * r
  const dash  = (Math.min(value, max) / max) * circ
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox="0 0 80 80">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle
          cx={cx} cy={cy} r={r} fill="none"
          stroke={color} strokeWidth="8"
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cy})`}
          style={{ transition: 'stroke-dasharray 0.8s ease' }}
        />
        <text x={cx} y={cy + 6} textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">{value}%</text>
      </svg>
      {label && <span className="text-xs text-gray-500">{label}</span>}
    </div>
  )
}

// ─── Input / Select helpers ───────────────────────────────────────────────────
export function FormInput({ label, error, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="label">{label}</label>}
      <input className={`input-field ${error ? 'border-red-400' : ''}`} {...props} />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}

export function FormSelect({ label, options, error, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="label">{label}</label>}
      <select className={`input-field cursor-pointer ${error ? 'border-red-400' : ''}`} {...props}>
        {options.map(o => (
          typeof o === 'string'
            ? <option key={o} value={o}>{o}</option>
            : <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}

export function FormTextarea({ label, error, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="label">{label}</label>}
      <textarea className={`input-field resize-none ${error ? 'border-red-400' : ''}`} rows={3} {...props} />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}
