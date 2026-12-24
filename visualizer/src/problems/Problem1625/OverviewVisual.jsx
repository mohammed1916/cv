// Overview visual: two moves on a digit string, adding to odd positions and rotating, explored to find the smallest reachable string. Own wording; loops and stops under reduced motion.
const CSS = `.p1625-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.p1625-svg{width:100%;max-width:340px;height:auto;overflow:visible}
.p1625-t{fill:var(--text);font-size:15px;font-family:monospace;text-anchor:middle;dominant-baseline:middle}
.p1625-d{fill:var(--text-dim);font-size:11px;text-anchor:middle}
.p1625-r{fill:var(--text);font-size:12px;font-family:monospace;text-anchor:middle}
.p1625-n{fill:var(--surface2);stroke:var(--border);stroke-width:1}
.p1625-h{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);stroke-width:2}
.p1625-k{opacity:0}
.p1625-k1{animation:p1625-a 8s linear infinite}
.p1625-k2{animation:p1625-b 8s linear infinite}
.p1625-k3{animation:p1625-c 8s linear infinite}
.p1625-k4{animation:p1625-d 8s linear infinite}
.p1625-caps{display:grid;min-height:40px;text-align:center}
.p1625-cap{grid-area:1/1;font-size:12px}
.p1625-goal{color:var(--primary);font-weight:600;text-align:center;font-size:12px}
@keyframes p1625-a{0%,22%{opacity:1}25%,100%{opacity:0}}
@keyframes p1625-b{0%,24%{opacity:0}25%,47%{opacity:1}50%,100%{opacity:0}}
@keyframes p1625-c{0%,49%{opacity:0}50%,72%{opacity:1}75%,100%{opacity:0}}
@keyframes p1625-d{0%,74%{opacity:0}75%,97%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1625-k{animation:none!important;opacity:0}.p1625-k4{opacity:1}}`

// Example: digits "3819", add a = 5 to odd positions, rotate right by b = 1.
const cx = i => 50 + i * 70
const row = (digits, y, hi = []) => digits.map((d, i) => (
  <g key={`${y}-${i}`}>
    <rect x={cx(i) - 25} y={y - 22} width="50" height="44" rx="7" className={hi.includes(i) ? 'p1625-h' : 'p1625-n'} />
    <text x={cx(i)} y={y} className="p1625-t">{d}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1625-wrap">
        <svg className="p1625-svg" viewBox="0 0 300 150" role="img" aria-label="A digit string changed by adding to odd positions and by rotating, one step at a time">
          <text x="150" y="16" className="p1625-d">start: 3 8 1 9</text>
          {row([3, 8, 1, 9], 50)}
          <g className="p1625-k p1625-k1">
            {row([3, 3, 1, 4], 110, [1, 3])}
            <text x="150" y="145" className="p1625-d">add 5 to the odd positions (mod 10)</text>
          </g>
          <g className="p1625-k p1625-k2">
            {row([4, 3, 3, 1], 110, [0])}
            <text x="150" y="145" className="p1625-d">rotate right by 1: the last digit moves to the front</text>
          </g>
          <g className="p1625-k p1625-k3">
            {row([4, 8, 3, 6], 110, [1, 3])}
            <text x="150" y="145" className="p1625-d">apply the add again to the new odd positions</text>
          </g>
          <g className="p1625-k p1625-k4">
            <text x="150" y="120" className="p1625-r">smallest string over all reachable ones</text>
          </g>
        </svg>
        <div className="p1625-caps">
          <div className="p1625-cap p1625-k p1625-k1">Adding to the odd positions changes only those digits, wrapping past 9.</div>
          <div className="p1625-cap p1625-k p1625-k2">Rotating moves digits around, so a later add can hit different positions.</div>
          <div className="p1625-cap p1625-k p1625-k3">Each state can be reached in many orders; the search keeps every new string once.</div>
          <div className="p1625-cap p1625-k p1625-k4">Among all strings reached, return the smallest in dictionary order.</div>
        </div>
        <div className="p1625-goal">Goal: the lexicographically smallest digit string reachable from the start by these two moves.</div>
      </div>
    </>
  )
}
