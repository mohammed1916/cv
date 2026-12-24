// Overview visual for 1509: after sorting, three moves trim three ends, so keep the narrowest window of n - 3 values.
const CSS = `.p1509-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1509-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1509-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1509-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1509-a{opacity:1;animation:p1509-ka 9s infinite}
.p1509-b{opacity:0;animation:p1509-kb 9s infinite}
.p1509-c{opacity:0;animation:p1509-kc 9s infinite}
.p1509-win{opacity:0}
.p1509-win.p1509-a{opacity:1}
@keyframes p1509-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1509-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1509-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1509-wrap *{animation:none!important}.p1509-b,.p1509-c{opacity:0!important}}`

// sorted values; trimming 3 values leaves a window of 3 middle values
const sorted = [1, 4, 7, 9, 12, 20]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1509-wrap">
        <svg viewBox="0 0 330 130" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Sorted values with windows of three values; the narrowest has range 5">
          {sorted.map((v, i) => (
            <g key={i}>
              <rect x={20 + i * 50} y="40" width="40" height="30" rx="5" fill="var(--surface2)" stroke="var(--border)" />
              <text x={40 + i * 50} y="60" textAnchor="middle" fill="var(--text)" fontSize="12">{v}</text>
            </g>
          ))}
          <rect className="p1509-win p1509-a" x="16" y="30" width="146" height="50" rx="8" fill="none" stroke="#dc2626" strokeWidth="2" />
          <rect className="p1509-win p1509-b" x="66" y="30" width="146" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
          <rect className="p1509-win p1509-c" x="116" y="30" width="146" height="50" rx="8" fill="none" stroke="#16a34a" strokeWidth="2" />
          <text className="p1509-a" x="20" y="104" fill="var(--text)" fontSize="11">Keep 1, 4, 7: range 6</text>
          <text className="p1509-b" x="20" y="104" fill="var(--text)" fontSize="11">Keep 4, 7, 9: range 5</text>
          <text className="p1509-c" x="20" y="104" fill="var(--text)" fontSize="11">Keep 7, 9, 12: range 5, the narrowest</text>
          <text x="20" y="122" fill="var(--text-dim)" fontSize="10">Each window is the middle 3 values after trimming 3 ends.</text>
        </svg>
        <div className="p1509-cap">
          <span className="p1509-a">Sorted values; trimming three ends leaves a window of three</span>
          <span className="p1509-b">Slide the window: each choice of trims gives one range</span>
          <span className="p1509-c">Keep the narrowest range seen so far</span>
        </div>
        <div className="p1509-goal">Goal: the smallest possible difference between largest and smallest after three moves.</div>
      </div>
    </>
  )
}
