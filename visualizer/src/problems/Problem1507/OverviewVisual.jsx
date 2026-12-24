// Overview visual for 1507: strip the ordinal suffix and map the month name to two digits.
const CSS = `.p1507-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1507-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1507-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1507-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1507-a{opacity:1;animation:p1507-ka 9s infinite}
.p1507-b{opacity:0;animation:p1507-kb 9s infinite}
.p1507-c{opacity:0;animation:p1507-kc 9s infinite}
.p1507-suffix{animation:p1507-gone 9s infinite}
.p1507-mon{animation:p1507-gone 9s infinite}
.p1507-num{opacity:0;animation:p1507-kb 9s infinite}
.p1507-out{opacity:0;animation:p1507-kc 9s infinite}
@keyframes p1507-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1507-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1507-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@keyframes p1507-gone{0%,30%{opacity:1}34%,100%{opacity:.15}}
@media (prefers-reduced-motion: reduce){.p1507-wrap *{animation:none!important}.p1507-b,.p1507-c,.p1507-num,.p1507-out{opacity:0!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1507-wrap">
        <svg viewBox="0 0 330 130" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Input 11th Mar 1987 turned into 1987-03-11">
          <rect x="10" y="10" width="46" height="30" rx="6" fill="var(--surface2)" stroke="var(--border)" />
          <text x="33" y="30" textAnchor="middle" fill="var(--text)" fontSize="13">11</text>
          <text className="p1507-suffix" x="62" y="30" fill="#dc2626" fontSize="13">th</text>
          <rect x="84" y="10" width="46" height="30" rx="6" fill="var(--surface2)" stroke="var(--border)" />
          <text className="p1507-mon" x="107" y="30" textAnchor="middle" fill="var(--text)" fontSize="13">Mar</text>
          <text className="p1507-num" x="107" y="30" textAnchor="middle" fill="var(--primary)" fontSize="13">03</text>
          <rect x="158" y="10" width="60" height="30" rx="6" fill="var(--surface2)" stroke="var(--border)" />
          <text x="188" y="30" textAnchor="middle" fill="var(--text)" fontSize="13">1987</text>
          <text className="p1507-out" x="20" y="90" fill="var(--primary)" fontSize="18" fontFamily="monospace">1987-03-11</text>
        </svg>
        <div className="p1507-cap">
          <span className="p1507-a">Strip the ordinal suffix &quot;th&quot; from the day</span>
          <span className="p1507-b">Replace the month name Mar with its two-digit number 03</span>
          <span className="p1507-c">Join year, month and day with dashes: YYYY-MM-DD</span>
        </div>
        <div className="p1507-goal">Goal: rewrite the date as YYYY-MM-DD with a two-digit month and day.</div>
      </div>
    </>
  )
}
