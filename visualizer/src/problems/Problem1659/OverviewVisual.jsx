// Overview visual for 1659: fill cells in reading order; the DP state is the profile of the last row plus the people still unplaced.
const CSS = `.p1659-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1659-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1659-cap>span{grid-area:1/1;animation:p1659-k1 12s infinite}
.p1659-cap>span:nth-child(2){animation-name:p1659-k2}
.p1659-cap>span:nth-child(3){animation-name:p1659-k3}
.p1659-c1{animation:p1659-k1 12s infinite}
.p1659-c2{animation:p1659-k2 12s infinite}
.p1659-c3{animation:p1659-k3 12s infinite}
.p1659-cur{animation:p1659-cur 12s infinite}
.p1659-cell{fill:var(--surface2);stroke:var(--border)}
.p1659-in{fill:var(--primary);fill-opacity:0.3;stroke:var(--primary)}
.p1659-ex{fill:var(--text-dim);fill-opacity:0.3;stroke:var(--text-dim)}
@keyframes p1659-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1659-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1659-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1659-cur{0%,30%{transform:translate(0,0)}33%,63%{transform:translate(60px,0)}66%,100%{transform:translate(120px,0)}}
@media (prefers-reduced-motion: reduce){.p1659-wrap *{animation:none!important}.p1659-cap>span:nth-child(n+2){opacity:0}.p1659-cap>span:first-child{opacity:1}.p1659-c1,.p1659-c2,.p1659-c3{opacity:1}}`

// 2 rows by 3 columns; reading order
const grid = [
  ['I', 'E', ''],
  ['', '', ''],
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1659-wrap">
        <svg viewBox="0 0 320 160" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Fill a small grid cell by cell, keeping the last row as a profile">
          {grid.map((row, r) => row.map((ch, c) => (
            <rect key={`${r}-${c}`} className="p1659-cell" x={40 + c * 60} y={30 + r * 56} width="52" height="46" rx="6" />
          )))}
          <g className="p1659-c1">
            <rect className="p1659-in" x="40" y="30" width="52" height="46" rx="6" />
            <text x="66" y="58" textAnchor="middle" fontSize="13" fill="var(--text)">I</text>
          </g>
          <g className="p1659-c2">
            <rect className="p1659-ex" x="100" y="30" width="52" height="46" rx="6" />
            <text x="126" y="58" textAnchor="middle" fontSize="13" fill="var(--text)">E</text>
          </g>
          <g className="p1659-c3">
            <rect className="p1659-in" x="160" y="30" width="52" height="46" rx="6" />
            <text x="186" y="58" textAnchor="middle" fontSize="13" fill="var(--text)">I</text>
          </g>
          <rect className="p1659-cur" x="40" y="26" width="52" height="54" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
          <rect x="230" y="30" width="70" height="46" rx="6" fill="var(--surface2)" stroke="var(--border)" />
          <text x="265" y="48" textAnchor="middle" fontSize="10" fill="var(--text-dim)">profile</text>
          <text x="265" y="66" textAnchor="middle" fontSize="11" fill="var(--text)">I E I</text>
          <text x="160" y="140" textAnchor="middle" fontSize="11" fill="var(--text-dim)">left neighbour and cell above change the score of each new person</text>
        </svg>
        <div className="p1659-cap">
          <span>Place an introvert in the first cell: it starts with a base score and no neighbours yet</span>
          <span>An extrovert next to it changes both scores, so the choice depends on the cell beside it</span>
          <span>The profile of the last row remembers which cells are occupied and by whom</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: the highest total score after placing up to the given counts.</div>
      </div>
    </>
  )
}
