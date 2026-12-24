// Overview visual for 1502: sort the values, then check that every neighbouring gap is equal.
const CSS = `.p1502-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1502-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1502-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1502-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1502-a{opacity:1;animation:p1502-ka 9s infinite}
.p1502-b{opacity:0;animation:p1502-kb 9s infinite}
.p1502-c{opacity:0;animation:p1502-kc 9s infinite}
@keyframes p1502-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1502-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1502-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1502-wrap *{animation:none!important}.p1502-b,.p1502-c{opacity:0!important}}`

const given = [7, 1, 5, 3]
const sorted = [1, 3, 5, 7]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1502-wrap">
        <svg viewBox="0 0 330 130" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Values before and after sorting with equal gaps of 2">
          <text x="10" y="22" fill="var(--text-dim)" fontSize="11">as given</text>
          {given.map((v, i) => (
            <g key={`g${i}`}>
              <rect x={60 + i * 62} y="6" width="48" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" />
              <text x={84 + i * 62} y="24" textAnchor="middle" fill="var(--text)" fontSize="13">{v}</text>
            </g>
          ))}
          <text x="10" y="70" fill="var(--text-dim)" fontSize="11">sorted</text>
          {sorted.map((v, i) => (
            <g key={`s${i}`}>
              <rect x={60 + i * 62} y="54" width="48" height="26" rx="5" fill="var(--primary)" opacity="0.85" />
              <text x={84 + i * 62} y="72" textAnchor="middle" fill="#fff" fontSize="13">{v}</text>
            </g>
          ))}
          {[1, 2, 3].map(i => (
            <text key={`d${i}`} className="p1502-c" x={108 + (i - 1) * 62} y="98" textAnchor="middle" fill="var(--primary)" fontSize="12">+2</text>
          ))}
          <text className="p1502-c" x="10" y="122" fill="var(--text)" fontSize="12">Every neighbouring gap is 2, so the answer is yes.</text>
        </svg>
        <div className="p1502-cap">
          <span className="p1502-a">The values arrive in no particular order: 7, 1, 5, 3</span>
          <span className="p1502-b">Sort them into 1, 3, 5, 7 so neighbours sit side by side</span>
          <span className="p1502-c">Check each gap: 3 - 1, 5 - 3 and 7 - 5 are all 2</span>
        </div>
        <div className="p1502-goal">Goal: can the values be reordered into a sequence with one common difference?</div>
      </div>
    </>
  )
}
