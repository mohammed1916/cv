// Overview visual for 1653: try every split; cost = b's left of the split (delete) + a's right of the split (delete).
const CSS = `.p1653-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1653-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1653-cap>span{grid-area:1/1;animation:p1653-k1 12s infinite}
.p1653-cap>span:nth-child(2){animation-name:p1653-k2}
.p1653-cap>span:nth-child(3){animation-name:p1653-k3}
.p1653-split{animation:p1653-move 12s infinite}
.p1653-tally{animation:p1653-k1 12s infinite}
.p1653-best{animation:p1653-k3 12s infinite}
.p1653-b{fill:var(--primary);fill-opacity:0.2;stroke:var(--primary)}
.p1653-a{fill:var(--surface2);stroke:var(--border)}
@keyframes p1653-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1653-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1653-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1653-move{0%,10%{transform:translateX(0)}15%,25%{transform:translateX(56px)}30%,40%{transform:translateX(112px)}45%,55%{transform:translateX(168px)}60%,70%{transform:translateX(224px)}75%,100%{transform:translateX(280px)}}
@media (prefers-reduced-motion: reduce){.p1653-wrap *{animation:none!important}.p1653-cap>span:nth-child(n+2){opacity:0}.p1653-cap>span:first-child{opacity:1}}`

const letters = ['b', 'a', 'a', 'b', 'a']
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1653-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Scan split points over a string of a and b letters and pick the cheapest split">
          {letters.map((ch, i) => (
            <g key={i}>
              <rect x={24 + i * 56} y="44" width="40" height="36" rx="6" className={ch === 'b' ? 'p1653-b' : 'p1653-a'} />
              <text x={44 + i * 56} y="68" textAnchor="middle" fontSize="15" fill="var(--text)">{ch}</text>
            </g>
          ))}
          <line className="p1653-split" x1="16" y1="30" x2="16" y2="90" stroke="var(--text)" strokeWidth="2" strokeDasharray="4 3" />
          <g className="p1653-tally" style={{ animation: "none" }}>
            <text x="160" y="110" textAnchor="middle" fontSize="11" fill="var(--text)">split after 'ba': b on left = 1, a on right = 2</text>
            <text x="160" y="126" textAnchor="middle" fontSize="11" fill="var(--text-dim)">cost = 1 + 2 = 3 (the split after 'baa' costs 2)</text>
          </g>
          <text className="p1653-best" x="160" y="144" textAnchor="middle" fontSize="12" fill="var(--primary)">lowest cost over all splits = 2</text>
        </svg>
        <div className="p1653-cap">
          <span>Slide a split line across the string and count the b's on its left and a's on its right</span>
          <span>Each split's cost is those two counts; the split with the smallest sum wins</span>
          <span>Goal: the minimum number of deletions that leaves all a's before all b's</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Costs are computed in one left-to-right sweep with running counts.</div>
      </div>
    </>
  )
}
