import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.jsx'
import {
  LayoutDashboard, FolderPlus, Calculator,
  TrendingUp, BarChart3, LogOut, Users
} from 'lucide-react'

const navItems = [
  { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard',  roles: ['ADMIN','MANAGER','DEVELOPER'] },
  { to: '/projects',    icon: FolderPlus,       label: 'Projects',   roles: ['ADMIN','MANAGER','DEVELOPER'] },
  { to: '/estimate',    icon: Calculator,       label: 'Estimation', roles: ['ADMIN','MANAGER'] },
  { to: '/progress',    icon: TrendingUp,       label: 'Progress',   roles: ['ADMIN','MANAGER','DEVELOPER'] },
  { to: '/reports',     icon: BarChart3,        label: 'Reports',    roles: ['ADMIN','MANAGER'] },
  { to: '/users',       icon: Users,            label: 'Users',      roles: ['ADMIN'] },
]

export default function Sidebar({ open }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const allowed = navItems.filter(item => item.roles.includes(user?.role))

  return (
    <aside
      className="flex-shrink-0 bg-primary-900 flex flex-col transition-all duration-300 overflow-hidden"
      style={{ width: open ? 220 : 0, minWidth: open ? 220 : 0 }}
    >
      <nav className="flex-1 px-3 py-6 space-y-1">
        {allowed.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* COCOMO formula reminder */}
      <div className="px-4 py-4 border-t border-white/10">
        <p className="text-xs text-indigo-400 font-semibold mb-2 uppercase tracking-wide">COCOMO Model</p>
        <code className="text-xs text-indigo-300 leading-relaxed block">
          E = a·(KLOC)^b<br />
          T = c·(E)^d
        </code>
      </div>

      {/* Logout */}
      <div className="px-3 pb-4">
        <button
          onClick={() => { logout(); navigate('/') }}
          className="sidebar-item sidebar-item-inactive w-full text-red-300 hover:text-red-200 hover:bg-red-900/20"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
