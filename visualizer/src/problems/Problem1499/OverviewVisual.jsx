// Overview visual for 1499: for each later point, the best earlier point inside the x-window.
const CSS = `.p1499-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1499-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1499-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1499-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1499-a{opacity:1;animation:p1499-ka 9s infinite}
.p1499-b{opacity:0;animation:p1499-kb 9s infinite}
.p1499-c{opacity:0;animation:p1499-kc 9s infinite}
.p1499-win{animation:p1499-ka 9s infinite}
@keyframes p1499-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1499-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1499-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1499-wrap *{animation:none!important}.p1499-b,.p1499-c{opacity:0!important}}`

// [x, y] points; the current point j is the last one, k = 5.
const pts = [[0, 3], [3, 0], [4, 5], [7, -2], [9, 4]]
const X = x => 30 + x * 30
const Y = y => 90 - y * 8

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1499-wrap">
        <svg viewBox="0 0 330 140" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Points on a plane with the window of x values within k to the left of the current point">
          <line x1="20" y1={Y(0)} x2="320" y2={Y(0)} stroke="var(--border)" />
          <rect className="p1499-win" x={X(4) - 8} y="14" width={X(9) - X(4) + 16} height="120" rx="6" fill="color-mix(in srgb, var(--primary) 12%, transparent)" stroke="var(--primary)" strokeDasharray="4 3" />
          {pts.map(([x, y], i) => (
            <g key={i}>
              <circle cx={X(x)} cy={Y(y)} r="5" fill={i === 4 ? '#dc2626' : 'var(--primary)'} />
              <text x={X(x) + 7} y={Y(y) - 6} fill="var(--text-dim)" fontSize="10">({x},{y})</text>
            </g>
          ))}
          <text x="20" y="132" fill="var(--text-dim)" fontSize="11">Red is the current point j; the shaded band holds earlier points with x within k = 5.</text>
        </svg>
        <div className="p1499-cap">
          <span className="p1499-a">Current point (9,4): earlier points with x from 4 to 7 are candidates</span>
          <span className="p1499-b">Store y - x for each candidate: (4,5) gives 1 and (7,-2) gives -9, so the deque keeps 1 at the front</span>
          <span className="p1499-c">Value = (y_i - x_i) + y_j + x_j = 1 + 4 + 9 = 14</span>
        </div>
        <div className="p1499-goal">Goal: maximise y_i + y_j + |x_i - x_j| over pairs with |x_i - x_j| at most k.</div>
      </div>
    </>
  )
}
