// Overview visual for 1498: sorted values, two pointers, and 2^(R - L) subsets when the ends fit.
const CSS = `.p1498-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1498-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1498-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1498-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1498-a{opacity:1;animation:p1498-ka 9s infinite}
.p1498-b{opacity:0;animation:p1498-kb 9s infinite}
.p1498-c{opacity:0;animation:p1498-kc 9s infinite}
.p1498-L{animation:p1498-moveL 9s infinite}
.p1498-R{animation:p1498-moveR 9s infinite}
@keyframes p1498-moveL{0%,32%{transform:translateX(0)}36%,100%{transform:translateX(70px)}}
@keyframes p1498-moveR{0%,64%{transform:translateX(0)}68%,100%{transform:translateX(-70px)}}
@keyframes p1498-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1498-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1498-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1498-wrap *{animation:none!important}.p1498-b,.p1498-c{opacity:0!important}}`

const sorted = [2, 3, 5, 6]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1498-wrap">
        <svg viewBox="0 0 330 120" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Sorted values with left and right pointers, target 8">
          {sorted.map((v, i) => (
            <g key={i}>
              <rect x={30 + i * 70} y={20} width={50} height={36} rx={6} fill="var(--surface2)" stroke="var(--border)" />
              <text x={55 + i * 70} y={44} textAnchor="middle" fill="var(--text)" fontSize="14">{v}</text>
            </g>
          ))}
          <g className="p1498-L"><text x="55" y="80" textAnchor="middle" fill="var(--primary)" fontSize="13">L</text></g>
          <g className="p1498-R"><text x="265" y="80" textAnchor="middle" fill="#dc2626" fontSize="13">R</text></g>
          <text x="20" y="108" fill="var(--text-dim)" fontSize="11">Target 8. If the smallest + largest fit, every subset between them works.</text>
        </svg>
        <div className="p1498-cap">
          <span className="p1498-a">2 + 6 = 8 fits: 2 is the minimum, so 2^3 = 8 subsets with 6 as the maximum</span>
          <span className="p1498-b">3 + 6 = 9 is too big: 6 cannot be a maximum, so R moves left</span>
          <span className="p1498-c">3 + 5 = 8 fits: add 2^1 = 2 subsets, then L moves right</span>
        </div>
        <div className="p1498-goal">Goal: count the subsequences whose minimum plus maximum stays within the target.</div>
      </div>
    </>
  )
}
