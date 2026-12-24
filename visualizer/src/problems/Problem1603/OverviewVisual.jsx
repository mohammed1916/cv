// Overview visual: three slot counters that decrease only when a car is accepted. Steps loop; reduced motion shows the final frame.
const SLOTS = [{ t: 'big', x: 40, n: 1 }, { t: 'medium', x: 110, n: 1 }, { t: 'small', x: 180, n: 0 }]
const STEPS = [
  'Three slot types start with counts: big 1, medium 1, small 0.',
  'addCar(big): one big slot is free, so accept it. Big drops to 0.',
  'addCar(big) again: no big slot left, so reject and return false.',
  'Counts never go below zero; each accepted car uses exactly one slot.',
]
const GOAL = 'Goal: each slot type keeps a count, and a car is accepted only when its slot type has room.'
const N = STEPS.length
const DUR = 12
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1603-c${i}`, i, false)}.p1603-c${i}{animation:p1603-c${i} ${DUR}s linear infinite}${win(`p1603-s${i}`, i, CUM)}.p1603-s${i}{animation:p1603-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1603-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1603-svg{width:100%;max-width:320px;height:auto}
.p1603-caps{display:grid;text-align:center;min-height:38px}
.p1603-caps>*{grid-area:1/1}
.p1603-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1603-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1603-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1603-wrap">
        <svg viewBox="0 0 260 150" className="p1603-svg" role="img" aria-label="Three parking slot counters for big, medium and small cars">
          {SLOTS.map(s => (
            <g key={s.t}>
              <rect x={s.x} y={40} width={50} height={60} rx={6} fill="var(--surface2)" stroke="var(--border)" />
              <text x={s.x + 25} y={76} textAnchor="middle" fill="var(--text)" fontSize="18">{s.n}</text>
              <text x={s.x + 25} y={124} textAnchor="middle" fill="var(--text-dim)" fontSize="12">{s.t}</text>
            </g>
          ))}
          <g className="p1603-s0">
            <text x="130" y="22" textAnchor="middle" fill="var(--text-dim)" fontSize="12">counts: big 1, medium 1, small 0</text>
          </g>
          <g className="p1603-s1">
            <rect x="40" y="40" width="50" height="60" rx="6" fill="var(--primary)" fillOpacity={0.3} stroke="var(--primary)" />
            <text x="65" y="76" textAnchor="middle" fill="var(--text)" fontSize="18">0</text>
            <text x="130" y="22" textAnchor="middle" fill="var(--primary)" fontSize="12">addCar(big): accept</text>
          </g>
          <g className="p1603-s2">
            <line x1="40" y1="40" x2="90" y2="100" stroke="var(--text-dim)" strokeWidth="2" />
            <line x1="90" y1="40" x2="40" y2="100" stroke="var(--text-dim)" strokeWidth="2" />
            <text x="130" y="22" textAnchor="middle" fill="var(--text-dim)" fontSize="12">addCar(big): reject</text>
          </g>
          <g className="p1603-s3">
            <text x="130" y="22" textAnchor="middle" fill="var(--primary)" fontSize="12">counts stay at zero or more</text>
          </g>
        </svg>
        <div className="p1603-caps">{STEPS.map((t, i) => <div key={i} className={`p1603-c${i}`}>{t}</div>)}</div>
        <div className="p1603-goal">{GOAL}</div>
      </div>
    </>
  )
}
