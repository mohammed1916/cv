// Overview visual: requests go to the next free server in cyclic order from i mod k. Steps loop; reduced motion shows the final frame.
const SERVERS = [{ id: 0, x: 60 }, { id: 1, x: 130 }, { id: 2, x: 200 }]
const STEPS = [
  'Request 0 starts at server 0 (0 mod 3) and it is free, so it goes there.',
  'Request 1 goes to server 1 and request 2 to server 2, both free.',
  'Request 3 starts at server 0, still busy, so it moves on to server 1.',
  'Request 4 starts at server 1, busy, and moves to server 2. Counts 1, 2, 2: the busiest are 1 and 2.',
]
const COUNTS = ['0:1  1:0  2:0', '0:1  1:1  2:1', '0:1  1:2  2:1', '0:1  1:2  2:2']
const GOAL = 'Goal: the server ids that handled the most requests, in ascending order.'
const N = STEPS.length
const DUR = 14
const CUM = false
const win = (name, i, cum) => { const a = (i * 100) / N, b = ((i + 1) * 100) / N; return `@keyframes ${name}{0%,${a}%{opacity:0}${a + 0.5}%,${cum ? 100 : b - 0.5}%{opacity:1}${cum ? '' : `${b}%,100%{opacity:0}`}}` }
const STEP_CSS = STEPS.map((_, i) => `${win(`p1606-c${i}`, i, false)}.p1606-c${i}{animation:p1606-c${i} ${DUR}s linear infinite}${win(`p1606-s${i}`, i, CUM)}.p1606-s${i}{animation:p1606-s${i} ${DUR}s linear infinite}`).join('')
const CSS = `.p1606-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1606-svg{width:100%;max-width:340px;height:auto}
.p1606-caps{display:grid;text-align:center;min-height:38px}
.p1606-caps>*{grid-area:1/1}
.p1606-goal{color:var(--text-dim);font-size:12px;text-align:center;max-width:320px}
${STEP_CSS}
@media (prefers-reduced-motion: reduce){${STEPS.map((_, i) => `.p1606-c${i}{animation:none!important;opacity:${i === N - 1 ? 1 : 0}}.p1606-s${i}{animation:none!important;opacity:${CUM || i === N - 1 ? 1 : 0}}`).join('')}}`

// Which server each step highlights and the count line shown under the ring
const HOT = [0, 1, 2, 1]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1606-wrap">
        <svg viewBox="0 0 260 130" className="p1606-svg" role="img" aria-label="Three servers in a row with request counts">
          {SERVERS.map(s => (
            <g key={s.id}>
              <rect x={s.x - 24} y={20} width={48} height={40} rx={8} fill="var(--surface2)" stroke="var(--border)" />
              <text x={s.x} y={45} textAnchor="middle" fill="var(--text)" fontSize="13">server {s.id}</text>
            </g>
          ))}
          {STEPS.map((_, i) => (
            <g key={i} className={`p1606-s${i}`}>
              <rect x={SERVERS[HOT[i]].x - 26} y={18} width={52} height={44} rx={9} fill="none" stroke="var(--primary)" strokeWidth="3" />
              <text x="130" y="95" textAnchor="middle" fill="var(--text)" fontSize="13" fontFamily="monospace">{COUNTS[i]}</text>
            </g>
          ))}
        </svg>
        <div className="p1606-caps">{STEPS.map((t, i) => <div key={i} className={`p1606-c${i}`}>{t}</div>)}</div>
        <div className="p1606-goal">{GOAL}</div>
      </div>
    </>
  )
}
