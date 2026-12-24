// Overview visual for 1508: list every contiguous subarray sum, sort them, add the sums at ranks left..right.
const CSS = `.p1508-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1508-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1508-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1508-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1508-a{opacity:1;animation:p1508-ka 9s infinite}
.p1508-b{opacity:0;animation:p1508-kb 9s infinite}
.p1508-c{opacity:0;animation:p1508-kc 9s infinite}
.p1508-made{animation:p1508-ka 9s infinite}
.p1508-sorted{opacity:0;animation:p1508-kb 9s infinite}
.p1508-pick{opacity:0;animation:p1508-kc 9s infinite}
@keyframes p1508-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1508-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1508-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1508-wrap *{animation:none!important}.p1508-b,.p1508-c,.p1508-sorted,.p1508-pick{opacity:0!important}}`

// array [1, 2, 3, 4]: all 10 contiguous sums in creation order, then sorted
const made = [1, 2, 3, 4, 3, 5, 7, 6, 9, 10]
const sorted = [1, 2, 3, 3, 4, 5, 6, 7, 9, 10]

function Row({ values, y, cls, picked }) {
  return values.map((v, i) => (
    <g key={`${y}-${i}`} className={cls}>
      <rect x={6 + i * 31} y={y} width={27} height={24} rx={4} fill={picked && picked(i) ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
      <text x={19.5 + i * 31} y={y + 16} textAnchor="middle" fill={picked && picked(i) ? '#fff' : 'var(--text)'} fontSize="11">{v}</text>
    </g>
  ))
}

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1508-wrap">
        <svg viewBox="0 0 330 110" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Ten subarray sums before and after sorting, ranks 3 to 5 highlighted">
          <g className="p1508-made"><Row values={made} y={6} /></g>
          <g className="p1508-sorted"><Row values={sorted} y={40} /></g>
          <g className="p1508-pick"><Row values={sorted} y={40} picked={i => i >= 2 && i <= 4} /></g>
          <text x="6" y="88" fill="var(--text-dim)" fontSize="11">Rank:  1 2 3 4 5 ... positions 3 to 5 are summed</text>
          <text className="p1508-pick" x="6" y="104" fill="var(--primary)" fontSize="12">3 + 3 + 4 = 10</text>
        </svg>
        <div className="p1508-cap">
          <span className="p1508-a">Make every contiguous subarray sum (10 of them for four values)</span>
          <span className="p1508-b">Sort all those sums into ascending order</span>
          <span className="p1508-c">Add the sums at ranks 3 to 5 inclusive</span>
        </div>
        <div className="p1508-goal">Goal: add the sums whose sorted ranks fall between left and right.</div>
      </div>
    </>
  )
}
