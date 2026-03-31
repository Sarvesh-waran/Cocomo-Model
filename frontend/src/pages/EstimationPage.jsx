import { useState } from 'react'
import { projectApi } from '../services/api'
import { calcCocomo, COCOMO_CONSTANTS, formatCurrency } from '../utils/cocomo'
import { Alert, FormInput, FormSelect, FormTextarea } from '../components/UI'
import { MiniBarChart } from '../components/UI'

export default function EstimationPage() {
  const [form, setForm]     = useState({ projectName:'', projectType:'ORGANIC', kloc:'', description:'' })
  const [result, setResult] = useState(null)
  const [error,  setError]  = useState('')
  const [success,setSuccess]= useState('')
  const [saving, setSaving] = useState(false)

  const handleCalc = () => {
    const klocNum = parseFloat(form.kloc)
    if (!form.projectName) { setError('Project name is required'); return }
    if (!form.kloc || isNaN(klocNum) || klocNum <= 0) { setError('Enter a valid positive KLOC value'); return }
    setError('')
    setResult(calcCocomo(form.projectType, klocNum))
  }

  const handleSave = async () => {
    if (!result) return
    setSaving(true); setError('')
    try {
      await projectApi.create({ ...form, kloc: parseFloat(form.kloc) })
      setSuccess(`✅ "${form.projectName}" saved to projects!`)
      setForm({ projectName:'', projectType:'ORGANIC', kloc:'', description:'' })
      setResult(null)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save project')
    } finally { setSaving(false) }
  }

  const consts = COCOMO_CONSTANTS[form.projectType] || COCOMO_CONSTANTS.ORGANIC

  return (
    <div className="fade-in space-y-6">
      <div>
        <h1 className="page-title">COCOMO Estimation</h1>
        <p className="page-subtitle">Use the Basic COCOMO model to estimate effort, time, team size, and cost.</p>
      </div>

      {error   && <Alert type="error"   message={error}   onDismiss={() => setError('')} />}
      {success && <Alert type="success" message={success} onDismiss={() => setSuccess('')} />}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input form */}
        <div className="card space-y-1">
          <h2 className="font-bold text-gray-900 mb-4">Project Details</h2>

          <FormInput label="Project Name *" placeholder="e.g. Banking Core System"
            value={form.projectName} onChange={e => setForm(p=>({...p,projectName:e.target.value}))} />

          <FormSelect label="Project Type *" value={form.projectType}
            onChange={e => setForm(p=>({...p,projectType:e.target.value}))}
            options={[
              { value:'ORGANIC',       label:'Organic (simple, familiar environment)' },
              { value:'SEMI_DETACHED', label:'Semi-Detached (medium complexity)' },
              { value:'EMBEDDED',      label:'Embedded (tight constraints, complex)' },
            ]}
          />

          <FormInput label="KLOC (Thousands of Lines of Code) *" type="number" min="0.1" step="0.1"
            placeholder="e.g. 32.5" value={form.kloc}
            onChange={e => setForm(p=>({...p,kloc:e.target.value}))} />

          <FormTextarea label="Description (optional)" placeholder="Brief project description…"
            value={form.description} onChange={e => setForm(p=>({...p,description:e.target.value}))} />

          {/* Constants box */}
          <div className="bg-indigo-50 rounded-xl p-4 mt-2">
            <p className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-3">
              COCOMO Constants — {form.projectType.replace('_',' ')}
            </p>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {[['a',consts.a],['b',consts.b],['c',consts.c],['d',consts.d]].map(([k,v]) => (
                <div key={k} className="bg-white rounded-lg p-2 text-center border border-indigo-100">
                  <p className="text-lg font-extrabold text-primary-600">{v}</p>
                  <p className="text-xs text-gray-400 font-mono">{k}</p>
                </div>
              ))}
            </div>
            <div className="font-mono text-xs text-indigo-600 space-y-1">
              <p>Effort = a × (KLOC)^b</p>
              <p>Dev Time = c × (Effort)^d</p>
              <p>Team Size = ⌈Effort ÷ DevTime⌉</p>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={handleCalc} className="btn-primary flex-1 py-3">
              🔢 Calculate
            </button>
            {result && (
              <button onClick={handleSave} disabled={saving} className="btn-secondary flex-1 py-3">
                {saving ? 'Saving…' : '💾 Save to Projects'}
              </button>
            )}
          </div>
        </div>

        {/* Result panel */}
        <div className="space-y-5">
          {result ? (
            <>
              <div className="card">
                <h2 className="font-bold text-gray-900 mb-4">Estimation Results</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label:'Estimated Effort',    value:`${result.effort} PM`,      sub:'Person-Months', color:'#4f46e5' },
                    { label:'Development Time',    value:`${result.devTime} mo`,     sub:'Months',        color:'#0891b2' },
                    { label:'Team Size',           value:`${result.teamSize}`,        sub:'Developers',    color:'#059669' },
                    { label:'Estimated Cost',      value:formatCurrency(result.cost), sub:'USD',           color:'#d97706' },
                  ].map(r => (
                    <div key={r.label} className="rounded-xl p-4" style={{ background: r.color + '10', border: `1px solid ${r.color}20` }}>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{r.label}</p>
                      <p className="text-2xl font-extrabold" style={{ color: r.color }}>{r.value}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{r.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Workings */}
                <div className="mt-4 bg-gray-50 rounded-xl p-4 font-mono text-xs text-gray-600 space-y-1">
                  <p className="font-bold text-gray-700 mb-2">Step-by-step calculation:</p>
                  <p>Effort   = {consts.a} × ({form.kloc})^{consts.b} = <strong className="text-primary-600">{result.effort} PM</strong></p>
                  <p>DevTime  = {consts.c} × ({result.effort})^{consts.d} = <strong className="text-primary-600">{result.devTime} months</strong></p>
                  <p>TeamSize = ⌈{result.effort} ÷ {result.devTime}⌉ = <strong className="text-primary-600">{result.teamSize} developers</strong></p>
                  <p>Cost     = {result.effort} × $8,000 = <strong className="text-green-600">{formatCurrency(result.cost)}</strong></p>
                </div>
              </div>

              {/* Cost breakdown chart */}
              <div className="card">
                <h2 className="font-bold text-gray-900 mb-4">Cost Breakdown Estimate</h2>
                <MiniBarChart height={140} color="#4f46e5"
                  data={[
                    { label: 'Team',  top: formatCurrency(result.teamSize * 6000 * (result.devTime || 1)), value: result.teamSize * 6000 * (result.devTime || 1) },
                    { label: 'Infra', top: formatCurrency(result.cost * 0.10), value: result.cost * 0.10 },
                    { label: 'Tools', top: formatCurrency(result.cost * 0.05), value: result.cost * 0.05 },
                    { label: 'QA',    top: formatCurrency(result.cost * 0.08), value: result.cost * 0.08 },
                    { label: 'Misc',  top: formatCurrency(result.cost * 0.03), value: result.cost * 0.03 },
                  ]}
                  label="Estimated cost distribution (USD)"
                />
              </div>
            </>
          ) : (
            <div className="card flex flex-col items-center justify-center min-h-72 text-center">
              <div className="text-6xl mb-4">🔢</div>
              <h3 className="text-lg font-bold text-gray-700 mb-2">Ready to Estimate</h3>
              <p className="text-gray-400 text-sm max-w-xs">
                Enter your project details on the left and click <strong>Calculate</strong> to see COCOMO estimates.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Reference table */}
      <div className="card">
        <h2 className="font-bold text-gray-900 mb-4">COCOMO Constants Reference</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="py-3 px-4 text-left font-bold text-gray-500 text-xs uppercase">Project Type</th>
                <th className="py-3 px-4 text-center font-bold text-gray-500 text-xs uppercase">a</th>
                <th className="py-3 px-4 text-center font-bold text-gray-500 text-xs uppercase">b</th>
                <th className="py-3 px-4 text-center font-bold text-gray-500 text-xs uppercase">c</th>
                <th className="py-3 px-4 text-center font-bold text-gray-500 text-xs uppercase">d</th>
                <th className="py-3 px-4 text-left font-bold text-gray-500 text-xs uppercase">Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                { type:'Organic',       key:'ORGANIC',       a:2.4, b:1.05, c:2.5, d:0.38, desc:'Small teams, good familiarity, flexible requirements' },
                { type:'Semi-Detached', key:'SEMI_DETACHED',  a:3.0, b:1.12, c:2.5, d:0.35, desc:'Medium teams, mix of experienced/inexperienced' },
                { type:'Embedded',      key:'EMBEDDED',       a:3.6, b:1.20, c:2.5, d:0.32, desc:'Tight hardware/software constraints, very complex' },
              ].map(r => (
                <tr key={r.type} className={`border-t border-gray-100 ${form.projectType === r.key ? 'bg-primary-50' : ''}`}>
                  <td className="py-3 px-4 font-semibold text-gray-800">{r.type}</td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-primary-600">{r.a}</td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-primary-600">{r.b}</td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-primary-600">{r.c}</td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-primary-600">{r.d}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{r.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
