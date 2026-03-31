import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.jsx'
import { LogOut, Bell, ChevronDown, Menu } from 'lucide-react'

export default function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth()
  const [dropOpen, setDropOpen] = useState(false)

  const roleColors = {
    ADMIN:     'bg-purple-100 text-purple-700',
    MANAGER:   'bg-blue-100 text-blue-700',
    DEVELOPER: 'bg-green-100 text-green-700',
  }

  const initials = user?.name
    ?.split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || '??'

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm h-16 flex items-center justify-between px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 border-0 bg-transparent cursor-pointer"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-2xl">📐</span>
          <span className="text-lg font-extrabold text-gray-900 hidden sm:block">
            COCOMO <span className="text-primary-600">Estimator</span>
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 relative border-0 bg-transparent cursor-pointer">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Role badge */}
        <span className={`hidden sm:inline-flex text-xs font-bold px-3 py-1 rounded-full ${roleColors[user?.role] || 'bg-gray-100 text-gray-600'}`}>
          {user?.role}
        </span>

        {/* User dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropOpen(p => !p)}
            className="flex items-center gap-2 border-0 bg-transparent cursor-pointer p-1 rounded-xl hover:bg-gray-50"
          >
            <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {initials}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-gray-900 leading-tight">{user?.name}</p>
              <p className="text-xs text-gray-400 leading-tight">{user?.email}</p>
            </div>
            <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
          </button>

          {dropOpen && (
            <div className="absolute right-0 top-12 bg-white rounded-xl shadow-lg border border-gray-100 w-48 py-1 z-50">
              <div className="px-4 py-2 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.email}</p>
              </div>
              <button
                onClick={() => { setDropOpen(false); logout(); }}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 border-0 bg-transparent cursor-pointer"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
