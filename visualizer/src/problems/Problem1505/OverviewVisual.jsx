// Overview visual for 1505: greedily bring the smallest digit reachable within the remaining swaps to each position.
const CSS = `.p1505-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1505-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1505-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1505-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1505-a{opacity:1;animation:p1505-ka 9s infinite}
.p1505-b{opacity:0;animation:p1505-kb 9s infinite}
.p1505-c{opacity:0;animation:p1505-kc 9s infinite}
.p1505-one{animation:p1505-one 9s infinite}
.p1505-two{animation:p1505-two 9s infinite}
@keyframes p1505-one{0%,4%{transform:translateX(0)}30%,100%{transform:translateX(-70px)}}
@keyframes p1505-two{0%,64%{transform:translateX(0)}68%,100%{transform:translateX(-70px)}}
@keyframes p1505-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1505-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1505-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1505-wrap *{animation:none!important}.p1505-b,.p1505-c{opacity:0!important}.p1505-one,.p1505-two{transform:none!important}}`

export default function OverviewVisual() {
  // digits 3 1 4 2, k = 2; the digit at index 1 moves left one step, index 3 moves left one step later
  const digits = [3, 1, 4, 2]
  return (
    <>
      <style>{CSS}</style>
      <div className="p1505-wrap">
        <svg viewBox="0 0 330 120" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Digits 3 1 4 2 with the smallest reachable digits moved left within two swaps">
          {digits.map((d, i) => {
            const cls = d === 1 ? 'p1505-one' : d === 2 ? 'p1505-two' : undefined
            return (
              <g key={i} className={cls}>
                <rect x={30 + i * 70} y="20" width="50" height="38" rx="6" fill={d === 1 || d === 2 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
                <text x={55 + i * 70} y="46" textAnchor="middle" fill={d === 1 || d === 2 ? '#fff' : 'var(--text)'} fontSize="16">{d}</text>
              </g>
            )
          })}
          <text x="20" y="90" fill="var(--text-dim)" fontSize="11">Budget k = 2 swaps. A digit moved left by j positions costs j swaps.</text>
        </svg>
        <div className="p1505-cap">
          <span className="p1505-a">Pick the smallest digit the budget can reach for the front slot</span>
          <span className="p1505-b">Repeat for the next slot with the swaps that remain</span>
          <span className="p1505-c">Spend the last swap to bring the 2 forward</span>
        </div>
        <div className="p1505-goal">Goal: the smallest number reachable with at most k adjacent swaps.</div>
      </div>
    </>
  )
}
