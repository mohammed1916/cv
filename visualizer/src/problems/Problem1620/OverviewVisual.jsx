// Overview visual: test integer spots on a grid, sum each tower's damped quality, and keep the best spot. Own wording; loops and stops under reduced motion.
const CSS = `.p1620-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1620-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1620-t{fill:var(--text);font-size:11px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1620-d{fill:var(--text-dim);font-size:10px;text-anchor:middle}
.p1620-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1620-grid{stroke:var(--border);stroke-width:1}
.p1620-tower{fill:var(--text-dim);stroke:var(--text);stroke-width:1}
.p1620-cand{fill:none;stroke:var(--primary);stroke-width:2.5}
.p1620-best{fill:var(--primary)}
.p1620-k{opacity:0}
.p1620-k1{animation:p1620-a 8s linear infinite}
.p1620-k2{animation:p1620-b 8s linear infinite}
.p1620-k3{animation:p1620-c 8s linear infinite}
.p1620-k4{animation:p1620-d 8s linear infinite}
.p1620-caps{display:grid;min-height:40px;text-align:center}
.p1620-cap{grid-area:1/1;font-size:12px}
.p1620-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1620-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1620-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1620-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1620-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1620-k{animation:none!important;opacity:0}.p1620-k4{opacity:1}}`

// Grid points 0..4 on each axis. Towers: [x, y, quality]; radius 2.
const towers = [[1, 1, 5], [3, 2, 8]]
const px = x => 30 + x * 50
const py = y => 30 + (4 - y) * 40

// Each candidate spot with its total: floor(quality / (1 + distance)) summed over towers in range.
const candidates = [
  { cls: 'p1620-k1', at: [0, 0], total: 2, note: '(0,0): total 2' },
  { cls: 'p1620-k2', at: [2, 1], total: 5, note: '(2,1): total 5' },
  { cls: 'p1620-k3', at: [2, 2], total: 6, note: '(2,2): total 6' },
  { cls: 'p1620-k4', at: [3, 2], total: 8, note: '(3,2): total 8, best' },
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1620-wrap">
        <svg className="p1620-svg" viewBox="0 0 260 210" role="img" aria-label="A grid of integer spots with two towers; a candidate spot is tested and the best total is kept">
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i}>
              <line x1={px(0)} y1={py(i)} x2={px(4)} y2={py(i)} className="p1620-grid" />
              <line x1={px(i)} y1={py(0)} x2={px(i)} y2={py(4)} className="p1620-grid" />
            </g>
          ))}
          {towers.map(([x, y, q], i) => (
            <g key={i}>
              <circle cx={px(x)} cy={py(y)} r="7" className="p1620-tower" />
              <text x={px(x)} y={py(y) - 12} className="p1620-d">T{i + 1} q={q}</text>
            </g>
          ))}
          {candidates.map(c => (
            <g key={c.cls} className={`p1620-k ${c.cls}`}>
              <circle cx={px(c.at[0])} cy={py(c.at[1])} r="11" className="p1620-cand" />
              <text x="130" y="196" className="p1620-r">{c.note}</text>
            </g>
          ))}
        </svg>
        <div className="p1620-caps">
          <div className="p1620-cap p1620-k p1620-k1">Test the spot (0,0): the tower at distance 1.4 adds a damped share, 2.</div>
          <div className="p1620-cap p1620-k p1620-k2">Move to (2,1): both towers reach it, and their shares add up to 5.</div>
          <div className="p1620-cap p1620-k p1620-k3">Try (2,2): closer to the stronger tower, so the total rises to 6.</div>
          <div className="p1620-cap p1620-k p1620-k4">Standing on the stronger tower at (3,2) gives 8, the best seen.</div>
        </div>
        <div className="p1620-goal">Goal: the integer point where the summed, distance-damped quality is highest; ties go to the smaller point.</div>
      </div>
    </>
  )
}
