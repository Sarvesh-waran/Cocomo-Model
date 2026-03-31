import { useState, useEffect } from 'react'
import { reportApi } from '../services/api'
import { Spinner, StatCard } from '../components/UI'
import { formatCurrency } from '../utils/cocomo'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line,
  RadarChart, PolarGrid, PolarAngleAxis, Radar
} from 'recharts'

const COLORS = ['#4f46e5','#0891b2','#22c55e','#d97706','#ef4444','#7c3aed']

export default function ReportsPage() {
  const [summary,  setSummary]  = useState(null)
  const [projects, setProjects] = useState([])
  const [progress, setProgress] = useState([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    Promise.all([reportApi.summary(), reportApi.projectsOverview(), reportApi.progressOverview()])
      .then(([s,p,pr]) => { setSummary(s.data); setProjects(p.data); setProgress(pr.data) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />

  // Chart data
  const effortData = projects.map(p => ({
    name: p.projectName?.split(' ')[0] || 'P',
    effort: p.estimatedEffort,
    cost: Math.round((p.estimatedCost || 0) / 1000),
  }))

  const statusData = [
    { name: 'On Track',  value: summary?.onTrackCount  || 0 },
    { name: 'Delayed',   value: summary?.delayedCount   || 0 },
    { name: 'Completed', value: summary?.completedCount || 0 },
  ].filter(d => d.value > 0)

  const typeData = ['ORGANIC','SEMI_DETACHED','EMBEDDED'].map(type => ({
    name: type.replace('_',' '),
    count: projects.filter(p => p.projectType === type).length,
  })).filter(d => d.count > 0)

  const progressData = progress.map(p => ({
    name: p.developerName?.split(' ')[0] || 'Dev',
    progress: p.progressPercentage,
    hours: p.hoursWorked,
  }))

  const radarData = projects.slice(0,5).map(p => ({
    project: p.projectName?.split(' ')[0],
    effort: p.estimatedEffort,
    time: p.estimatedTime,
    team: (p.estimatedTeamSize || 1) * 10,
  }))

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 text-xs">
        <p className="font-bold text-gray-900 mb-1">{label}</p>
        {payload.map(e => (
          <p key={e.name} style={{ color: e.color }}>{e.name}: <strong>{e.value}</strong></p>
        ))}
      </div>
    )
  }

  return (
    <div className="fade-in space-y-7">
      <div>
        <h1 className="page-title">Analytics & Reports</h1>
        <p className="page-subtitle">Visualize project metrics, estimated vs actual, and team performance.</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label="Total Projects"    value={summary?.totalProjects   ?? 0} icon="📁" color="#4f46e5" />
        <StatCard label="Total Est. Cost"   value={formatCurrency(summary?.totalEstCost ?? 0)} icon="💵" color="#059669" />
        <StatCard label="Total Effort (PM)" value={`${(summary?.totalEffort ?? 0).toFixed(0)}`} icon="⚙️" color="#7c3aed" />
        <StatCard label="Avg Progress"      value={`${summary?.avgProgress ?? 0}%`} icon="📈" color="#0891b2" />
        <StatCard label="Hours Logged"      value={`${summary?.totalHoursWorked ?? 0}h`} icon="⏱️" color="#d97706" />
      </div>

      {/* Row 1: Effort bar + Status pie */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <h2 className="font-bold text-gray-900 mb-5">Estimated Effort & Cost by Project</h2>
          {effortData.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">No project data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={effortData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="effort" name="Effort (PM)"  fill="#4f46e5" radius={[4,4,0,0]} />
                <Bar dataKey="cost"   name="Cost ($K)"    fill="#0891b2" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card">
          <h2 className="font-bold text-gray-900 mb-5">Project Status Distribution</h2>
          {statusData.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">No progress data</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                    dataKey="value" paddingAngle={3}>
                    {statusData.map((_, i) => (
                      <Cell key={i} fill={['#22c55e','#ef4444','#4f46e5'][i] || COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-2 mt-2">
                {statusData.map((d,i) => (
                  <div key={d.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: ['#22c55e','#ef4444','#4f46e5'][i] || COLORS[i] }} />
                      <span className="text-gray-600">{d.name}</span>
                    </div>
                    <span className="font-bold text-gray-900">{d.value}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Row 2: Progress line chart + Type pie */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <h2 className="font-bold text-gray-900 mb-5">Developer Progress vs Hours Worked</h2>
          {progressData.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">No progress data</p>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={progressData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar yAxisId="left"  dataKey="progress" name="Progress (%)" fill="#4f46e5" radius={[4,4,0,0]} />
                <Bar yAxisId="right" dataKey="hours"    name="Hours"        fill="#22c55e" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card">
          <h2 className="font-bold text-gray-900 mb-5">Projects by Type</h2>
          {typeData.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">No data</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={typeData} cx="50%" cy="50%" outerRadius={80} dataKey="count" paddingAngle={3}>
                    {typeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-2 mt-2">
                {typeData.map((d, i) => (
                  <div key={d.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                      <span className="text-gray-600 capitalize">{d.name.toLowerCase()}</span>
                    </div>
                    <span className="font-bold text-gray-900">{d.count}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Row 3: Radar chart */}
      {radarData.length >= 2 && (
        <div className="card">
          <h2 className="font-bold text-gray-900 mb-5">Project Metrics Radar (top 5)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="project" tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Radar name="Effort"   dataKey="effort" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.3} />
              <Radar name="Time"     dataKey="time"   stroke="#0891b2" fill="#0891b2" fillOpacity={0.2} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Detailed table */}
      <div className="card overflow-hidden p-0">
        <div className="p-6 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Full Project Report</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                {['Project','Type','KLOC','Effort (PM)','Dev Time','Team','Est. Cost','Progress'].map(h => (
                  <th key={h} className="py-3 px-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map(p => {
                const prog = progress.find(r => r.projectId === p.id)
                return (
                  <tr key={p.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 px-4 font-semibold text-gray-900">{p.projectName}</td>
                    <td className="py-3 px-4 text-gray-500 text-xs">{p.projectType?.replace('_','-')}</td>
                    <td className="py-3 px-4 font-mono text-gray-700">{p.kloc}</td>
                    <td className="py-3 px-4 font-bold text-primary-600">{p.estimatedEffort}</td>
                    <td className="py-3 px-4 text-gray-600">{p.estimatedTime} mo</td>
                    <td className="py-3 px-4 text-gray-600">{p.estimatedTeamSize}</td>
                    <td className="py-3 px-4 font-bold text-green-600">{formatCurrency(p.estimatedCost)}</td>
                    <td className="py-3 px-4 min-w-32">
                      {prog ? (
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-primary-500" style={{ width: prog.progressPercentage + '%' }} />
                          </div>
                          <span className="text-xs text-gray-500 w-8">{prog.progressPercentage}%</span>
                        </div>
                      ) : (
                        <span className="text-gray-300 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
