import { useNavigate } from 'react-router-dom'

const FEATURES = [
  { icon: '💰', title: 'Cost Estimation',    desc: 'Accurately estimate project effort, time, and cost using the proven Basic COCOMO model formulas.' },
  { icon: '📊', title: 'Project Monitoring', desc: 'Track every project in real-time. Compare estimated vs actual progress at a glance.' },
  { icon: '🧑‍💻', title: 'Developer Updates',  desc: 'Developers submit live progress updates. Managers see everything in one place.' },
  { icon: '📈', title: 'Analytics & Reports', desc: 'Rich charts and reports for data-driven decisions. Export to share with stakeholders.' },
]

const TESTIMONIALS = [
  { name: 'John Smith',   role: 'CTO, TechVentures',        initials: 'JS', color: '#4f46e5', text: '"This platform transformed how we plan software projects. Estimates are accurate and the team visibility is incredible."' },
  { name: 'Priya Sharma', role: 'PM, CloudBuilders',         initials: 'PS', color: '#0891b2', text: '"Clean, intuitive, and powerful. The COCOMO calculator saves hours of manual work every sprint planning session."' },
  { name: 'David Lee',    role: 'Engineering Lead, DevCorp', initials: 'DL', color: '#059669', text: '"The estimated vs actual comparison reports have completely changed how we do project retrospectives."' },
]

const STATS = [
  { value: '500+', label: 'Projects Estimated' },
  { value: '98%',  label: 'Estimation Accuracy' },
  { value: '3×',   label: 'Faster Planning' },
  { value: '200+', label: 'Teams Worldwide' },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="font-sans">
      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 h-16 flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
          <span>📐</span>
          <span>COCOMO <span className="text-primary-600">Estimator</span></span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors hidden sm:block">Features</a>
          <a href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors hidden sm:block">Reviews</a>
          <a href="#about" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors hidden sm:block">About</a>
          <button onClick={() => navigate('/login')} className="btn-primary text-sm py-2 px-5">
            Login
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-600 text-white min-h-screen flex items-center">
        {/* decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-indigo-400/10 rounded-full translate-y-1/2" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Text */}
          <div>
            <span className="inline-block bg-white/10 border border-white/20 text-indigo-200 text-xs font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
              Basic COCOMO Model v2.0
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Software Cost<br />
              <span className="text-indigo-300">Estimation</span> using<br />
              the COCOMO Model
            </h1>
            <p className="text-lg text-indigo-200 leading-relaxed mb-8 max-w-lg">
              Estimate software development effort, cost, and time using the COCOMO model.
              Track project progress efficiently with role-based dashboards.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate('/login')} className="bg-white text-primary-700 hover:bg-indigo-50 font-bold py-3 px-8 rounded-xl transition-all duration-150 active:scale-95 text-base">
                Get Started →
              </button>
              <a href="#features" className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-xl transition-all duration-150 text-base">
                Learn More
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 mt-12">
              {STATS.map(s => (
                <div key={s.label}>
                  <div className="text-3xl font-extrabold text-indigo-200">{s.value}</div>
                  <div className="text-xs text-indigo-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Code card illustration */}
          <div className="hidden lg:flex justify-center">
            <div className="bg-white/8 backdrop-blur-md border border-white/15 rounded-2xl p-7 max-w-sm w-full shadow-2xl">
              {/* Window dots */}
              <div className="flex gap-2 mb-5">
                {['#ef4444','#f59e0b','#22c55e'].map(c => (
                  <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
                ))}
              </div>
              {/* Code snippet */}
              <pre className="font-mono text-sm leading-7 text-indigo-100 overflow-x-auto">
{`// Basic COCOMO Model
function estimate(kloc, type) {
  const { a, b, c, d } = constants[type];

  const effort  = a * kloc ** b;
  // → 97.41 Person-Months

  const devTime = c * effort ** d;
  // → 14.2 Months

  const team = Math.ceil(effort / devTime);
  // → 7 Developers

  return { effort, devTime, team };
}`}
              </pre>
              {/* Result chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[['⏱ 97.4 PM','bg-indigo-500/30'],['📅 14.2 mo','bg-teal-500/30'],['👥 7 devs','bg-purple-500/30'],['💵 $779K','bg-green-500/30']].map(([t,bg]) => (
                  <span key={t} className={`text-xs font-semibold px-3 py-1 rounded-full text-white ${bg}`}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-xs font-bold uppercase tracking-widest">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
              Everything for Software Estimation
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              From initial estimation to final delivery — manage your entire software development lifecycle.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="card text-center hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="about" className="py-24 bg-white px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">How COCOMO Works</h2>
          <p className="text-gray-500 mb-14 max-w-2xl mx-auto">The Basic COCOMO model uses two simple formulas to estimate your software project.</p>

          <div className="grid md:grid-cols-3 gap-8 mb-14">
            {[
              { step: '1', title: 'Enter KLOC', desc: 'Provide the estimated Thousands of Lines of Code and select your project type.', icon: '📝' },
              { step: '2', title: 'COCOMO Calculates', desc: 'Effort = a×(KLOC)^b   Development Time = c×(Effort)^d', icon: '🔢', mono: true },
              { step: '3', title: 'Get Estimates', desc: 'Receive effort in person-months, timeline in months, team size, and total cost.', icon: '✅' },
            ].map(s => (
              <div key={s.step} className="card relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary-600 text-white text-sm font-bold rounded-full flex items-center justify-center">
                  {s.step}
                </div>
                <div className="text-3xl mt-3 mb-3">{s.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className={`text-gray-500 text-sm ${s.mono ? 'font-mono' : ''}`}>{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Constants table */}
          <div className="card overflow-hidden">
            <h3 className="font-bold text-gray-900 mb-4">COCOMO Constants Reference</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary-50 text-primary-900">
                    <th className="py-3 px-4 text-left font-bold">Project Type</th>
                    <th className="py-3 px-4 font-bold">a</th>
                    <th className="py-3 px-4 font-bold">b</th>
                    <th className="py-3 px-4 font-bold">c</th>
                    <th className="py-3 px-4 font-bold">d</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Organic',       a:2.4, b:1.05, c:2.5, d:0.38 },
                    { name: 'Semi-Detached', a:3.0, b:1.12, c:2.5, d:0.35 },
                    { name: 'Embedded',      a:3.6, b:1.20, c:2.5, d:0.32 },
                  ].map(r => (
                    <tr key={r.name} className="border-t border-gray-100">
                      <td className="py-3 px-4 font-semibold text-gray-800">{r.name}</td>
                      <td className="py-3 px-4 text-center text-primary-600 font-mono font-bold">{r.a}</td>
                      <td className="py-3 px-4 text-center text-primary-600 font-mono font-bold">{r.b}</td>
                      <td className="py-3 px-4 text-center text-primary-600 font-mono font-bold">{r.c}</td>
                      <td className="py-3 px-4 text-center text-primary-600 font-mono font-bold">{r.d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-24 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-gray-900">Trusted by Engineering Teams</h2>
            <p className="text-gray-500 mt-3">See what project managers and developers are saying.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="card hover:shadow-md transition-shadow">
                <div className="text-5xl text-gray-200 font-serif leading-none mb-3">"</div>
                <p className="text-gray-700 text-sm leading-relaxed mb-6">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ background: t.color }}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-r from-primary-600 to-indigo-600 py-20 px-6 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Start Estimating Smarter Today</h2>
        <p className="text-indigo-200 text-lg mb-8 max-w-xl mx-auto">
          Join hundreds of engineering teams using COCOMO Estimator to plan and deliver software on time.
        </p>
        <button onClick={() => navigate('/login')} className="bg-white text-primary-700 hover:bg-indigo-50 font-bold py-3 px-10 rounded-xl transition-all text-lg active:scale-95">
          Get Started Free
        </button>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-primary-900 text-indigo-300 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <div className="text-white font-extrabold text-lg mb-1">📐 COCOMO Estimator</div>
              <p className="text-sm text-indigo-400">Software Cost Estimation System using the Basic COCOMO Model</p>
            </div>
            <div className="flex gap-6 text-sm">
              {['Privacy Policy','Terms','Contact','API Docs'].map(l => (
                <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
              ))}
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-6 text-center text-xs text-indigo-500">
            © 2025 COCOMO Estimator. Built with React + Spring Boot + MySQL.
          </div>
        </div>
      </footer>
    </div>
  )
}
