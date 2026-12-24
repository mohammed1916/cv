// Overview visual for 1492: walk candidate divisors upward and count the ones that divide n.
const CSS = `.p1492-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1492-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1492-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1492-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1492-a{opacity:1;animation:p1492-ka 9s infinite}
.p1492-b{opacity:0;animation:p1492-kb 9s infinite}
.p1492-c{opacity:0;animation:p1492-kc 9s infinite}
.p1492-ptr{animation:p1492-move 9s infinite}
@keyframes p1492-move{0%,20%{transform:translateX(0)}30%,50%{transform:translateX(26px)}60%,100%{transform:translateX(52px)}}
@keyframes p1492-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1492-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1492-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1492-wrap *{animation:none!important}.p1492-b,.p1492-c{opacity:0!important}.p1492-ptr{transform:translateX(0)}}`

const cells = Array.from({ length: 12 }, (_, i) => i + 1)
const factors = new Set([1, 2, 3, 4, 6, 12])

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1492-wrap">
        <svg viewBox="0 0 330 96" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Candidates 1 to 12 with a pointer testing divisors of 12">
          <rect className="p1492-ptr" x="3" y="6" width="22" height="26" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2" />
          {cells.map((d, i) => {
            const x = 3 + i * 26
            const isFactor = factors.has(d) && d <= 3
            return (
              <g key={d}>
                <rect x={x} y={8} width={22} height={22} rx={4} fill={isFactor ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" opacity={isFactor ? 0.8 : 1} />
                <text x={x + 11} y={23} textAnchor="middle" fill="var(--text)" fontSize="11">{d}</text>
              </g>
            )
          })}
          <text x="3" y="58" fill="var(--text-dim)" fontSize="11">Candidate d: divides 12 when 12 % d = 0</text>
          <text x="3" y="76" fill="var(--text)" fontSize="12">Factors found: {'1, 2, 3'}  (count 3 = k)</text>
        </svg>
        <div className="p1492-cap">
          <span className="p1492-a">Test d = 1, 2, 3 in order against 12</span>
          <span className="p1492-b">1 and 2 divide 12: factors so far are 1 and 2</span>
          <span className="p1492-c">3 divides 12 and is factor number 3, so 3 is the answer</span>
        </div>
        <div className="p1492-goal">Goal: return the kth smallest divisor of n, or -1 if n has fewer than k.</div>
      </div>
    </>
  )
}
