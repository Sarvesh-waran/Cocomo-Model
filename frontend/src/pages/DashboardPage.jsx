import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.jsx'
import { reportApi, projectApi, progressApi } from '../services/api'
import { StatCard, ProgressBar, Badge, Spinner, MiniBarChart } from '../components/UI'
import { formatCurrency, formatDate } from '../utils/cocomo'

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [summary,  setSummary]  = useState(null)
  const [projects, setProjects] = useState([])
  const [progress, setProgress] = useState([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    Promise.all([
      reportApi.summary(),
      projectApi.getAll(),
      progressApi.getAll(),
    ]).then(([s, p, pr]) => {
      setSummary(s.data)
      setProjects(p.data.slice(0, 5))
      setProgress(pr.data.slice(0, 6))
    }).catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="fade-in space-y-7">
      {/* Header */}
      <div>
        <h1 className="page-title">{greeting()}, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="page-subtitle">Here's what's happening across your projects today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Projects"     value={summary?.totalProjects   ?? 0}  icon="📁" color="#4f46e5" />
        <StatCard label="Total Est. Cost"    value={formatCurrency(summary?.totalEstCost ?? 0)} icon="💵" color="#059669" />
        <StatCard label="Avg Progress"       value={`${summary?.avgProgress ?? 0}%`} icon="📈" color="#0891b2" />
        <StatCard label="Delayed Projects"   value={summary?.delayedCount   ?? 0}  icon="⚠️" color="#dc2626" />
      </div>

      {/* Second row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Effort"       value={`${(summary?.totalEffort ?? 0).toFixed(0)} PM`} icon="⚙️" color="#7c3aed" />
        <StatCard label="Hours Logged"       value={`${summary?.totalHoursWorked ?? 0}h`} icon="⏱️" color="#d97706" />
        <StatCard label="On Track"           value={summary?.onTrackCount   ?? 0}  icon="✅" color="#059669" />
        <StatCard label="Team Members"       value={summary?.totalUsers     ?? 0}  icon="👥" color="#0891b2" />
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Projects table */}
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900">Active Projects</h2>
            <button onClick={() => navigate('/projects')} className="text-xs text-primary-600 font-semibold hover:underline border-0 bg-transparent cursor-pointer">
              View all →
            </button>
          </div>
          {projects.length === 0 ? (
            <p className="text-gray-400 text-sm py-6 text-center">No projects yet</p>
          ) : (
            <div className="space-y-3">
              {projects.map(p => (
                <div key={p.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-gray-900 truncate">{p.projectName}</p>
                    <p className="text-xs text-gray-400">{p.projectType?.replace('_','-')} · {p.kloc} KLOC</p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-3">
                    <p className="font-bold text-sm text-primary-600">{p.estimatedEffort} PM</p>
                    <p className="text-xs text-gray-400">{formatCurrency(p.estimatedCost)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Progress list */}
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900">Team Progress</h2>
            <button onClick={() => navigate('/progress')} className="text-xs text-primary-600 font-semibold hover:underline border-0 bg-transparent cursor-pointer">
              View all →
            </button>
          </div>
          {progress.length === 0 ? (
            <p className="text-gray-400 text-sm py-6 text-center">No progress updates yet</p>
          ) : (
            <div className="space-y-4">
              {progress.map(p => (
                <div key={p.id}>
                  <div className="flex justify-between items-center mb-1.5">
                    <div>
                      <span className="text-sm font-semibold text-gray-800">{p.developerName}</span>
                      <span className="text-xs text-gray-400 ml-2">{p.projectId && projects.find(pr=>pr.id===p.projectId)?.projectName || `Project #${p.projectId}`}</span>
                    </div>
                    <Badge status={p.status} />
                  </div>
                  <ProgressBar
                    value={p.progressPercentage}
                    color={p.status === 'DELAYED' ? '#ef4444' : p.status === 'COMPLETED' ? '#22c55e' : '#4f46e5'}
                    height={6}
                  />
                  <p className="text-xs text-gray-400 mt-1">{p.progressPercentage}% · {p.hoursWorked}h worked</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bar chart */}
      {projects.length > 0 && (
        <div className="card">
          <h2 className="font-bold text-gray-900 mb-5">Estimated Effort by Project (Person-Months)</h2>
          <MiniBarChart
            height={160}
            color="#4f46e5"
            data={projects.map(p => ({
              label: p.projectName?.split(' ')[0] || 'Project',
              top:   `${p.estimatedEffort}PM`,
              value: p.estimatedEffort || 0
            }))}
          />
        </div>
      )}

      {/* Status breakdown */}
      {summary && (
        <div className="card">
          <h2 className="font-bold text-gray-900 mb-5">Project Status Overview</h2>
          <div className="space-y-4">
            {[
              { label: 'On Track',    count: summary.onTrackCount,   color: '#22c55e' },
              { label: 'Delayed',     count: summary.delayedCount,    color: '#ef4444' },
              { label: 'Going Ahead', count: summary.goingAheadCount, color: '#3b82f6' },
              { label: 'Completed',   count: summary.completedCount,  color: '#10b981' },
            ].map(s => {
              const total = (summary.onTrackCount || 0) + (summary.delayedCount || 0) + (summary.completedCount || 0) + (summary.goingAheadCount || 0)
              const pct = total ? Math.round((s.count / total) * 100) : 0
              return (
                <div key={s.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-gray-700">{s.label}</span>
                    <span className="text-gray-400">{s.count} ({pct}%)</span>
                  </div>
                  <ProgressBar value={pct} color={s.color} height={10} />
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
