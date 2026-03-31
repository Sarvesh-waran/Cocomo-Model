import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './hooks/useAuth.jsx'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import HomePage      from './pages/HomePage'
import LoginPage     from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProjectsPage  from './pages/ProjectsPage'
import EstimationPage from './pages/EstimationPage'
import ProgressPage  from './pages/ProgressPage'
import ReportsPage   from './pages/ReportsPage'
import UsersPage     from './pages/UsersPage'

// Protected wrapper – redirects to /login if not authenticated
function ProtectedLayout({ children }) {
  const { user, loading } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin w-10 h-10" />
      </div>
    )
  }
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar onToggleSidebar={() => setSidebarOpen(p => !p)} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar open={sidebarOpen} />
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

// Public route – redirects to /dashboard if already logged in
function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (user) return <Navigate to="/dashboard" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<PublicRoute><HomePage /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />

      {/* Protected */}
      <Route path="/dashboard" element={<ProtectedLayout><DashboardPage /></ProtectedLayout>} />
      <Route path="/projects"  element={<ProtectedLayout><ProjectsPage /></ProtectedLayout>} />
      <Route path="/estimate"  element={<ProtectedLayout><EstimationPage /></ProtectedLayout>} />
      <Route path="/progress"  element={<ProtectedLayout><ProgressPage /></ProtectedLayout>} />
      <Route path="/reports"   element={<ProtectedLayout><ReportsPage /></ProtectedLayout>} />
      <Route path="/users"     element={<ProtectedLayout><UsersPage /></ProtectedLayout>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
