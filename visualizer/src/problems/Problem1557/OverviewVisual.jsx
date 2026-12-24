// Overview visual: directed graph, arrows counted per target, vertices with no incoming arrow are the starts. Own graph.
const P = 'p1557'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:420px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const NODES = { 0: [50, 60], 1: [190, 30], 2: [50, 140], 3: [190, 130], 4: [330, 80] }
const EDGES = [[0, 1], [2, 1], [2, 3], [3, 4]]
const STEPS = [
  'A directed graph. Every vertex starts with zero arrows pointing into it.',
  'Each arrow adds one incoming count to the vertex it points at: vertex 1 gets two, vertex 3 gets one.',
  'Vertices 0 and 2 have no arrow pointing at them. Nothing else can reach them, so they must be chosen.',
  'Vertices 3 and 4 are reached from chosen starts, so they need no extra start. Answer: [0, 2].',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 170" role="img" aria-label="Graph with edges 0 to 1, 2 to 1, 2 to 3, 3 to 4; starts are 0 and 2">
          {EDGES.map(([a, b], k) => {
            const [x1, y1] = NODES[a]
            const [x2, y2] = NODES[b]
            return <line key={`${a}-${b}`} className={`${P}-hl`} style={at(k === 0 || k === 1 ? 1 : 2)} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--primary)" strokeWidth="2.5" />
          })}
          {Object.entries(NODES).map(([id, [cx, cy]]) => {
            const isStart = id === '0' || id === '2'
            return (
              <g key={id} className={isStart ? `${P}-hl` : undefined} style={isStart ? at(3) : undefined}>
                <circle cx={cx} cy={cy} r="16" fill="var(--surface2)" stroke="var(--border)" />
                <text x={cx} y={cy + 5} textAnchor="middle" fontSize="13" fill="var(--text)">{id}</text>
              </g>
            )
          })}
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the vertices with no incoming arrows, which reach the whole graph.</div>
      </div>
    </>
  )
}
