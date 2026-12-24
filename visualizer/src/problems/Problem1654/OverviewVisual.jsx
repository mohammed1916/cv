// Overview visual for 1654: BFS over (position, last jump was backward); no two backward jumps in a row.
const CSS = `.p1654-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1654-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1654-cap>span{grid-area:1/1;animation:p1654-k1 12s infinite}
.p1654-cap>span:nth-child(2){animation-name:p1654-k2}
.p1654-cap>span:nth-child(3){animation-name:p1654-k3}
.p1654-dot{animation:p1654-path 12s infinite}
.p1654-fwd{fill:none;stroke:var(--primary);stroke-width:2}
.p1654-back{fill:none;stroke:var(--text-dim);stroke-width:2;stroke-dasharray:4 3}
.p1654-no{animation:p1654-k2 12s infinite;stroke:var(--text);stroke-width:2}
.p1654-wall{fill:var(--text-dim)}
@keyframes p1654-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1654-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1654-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1654-path{0%{transform:translate(0,0)}20%{transform:translate(136px,0)}40%{transform:translate(68px,0)}60%,100%{transform:translate(204px,0)}}
@media (prefers-reduced-motion: reduce){.p1654-wrap *{animation:none!important}.p1654-cap>span:nth-child(n+2){opacity:0}.p1654-cap>span:first-child{opacity:1}}`

const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8]
const forbidden = [5]
const sx = i => 20 + i * 34

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1654-wrap">
        <svg viewBox="0 0 330 130" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Jumps on a number line: forward by a, back by b, with no two backward jumps in a row">
          {cells.map(i => (
            <g key={i}>
              <rect x={sx(i) - 12} y="70" width="24" height="24" rx="4" fill={forbidden.includes(i) ? 'var(--text-dim)' : 'var(--surface2)'} stroke="var(--border)" />
              <text x={sx(i)} y="110" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{i}</text>
            </g>
          ))}
          <path className="p1654-fwd" d="M 20 66 Q 90 20 156 66" />
          <path className="p1654-back" d="M 156 66 Q 124 40 88 66" />
          <path className="p1654-fwd" d="M 88 66 Q 150 26 220 66" />
          <text x="290" y="60" fontSize="10" fill="var(--text-dim)">home</text>
          <rect x={sx(8) - 12} y="70" width="24" height="24" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2" />
          <g className="p1654-dot">
            <circle cx="20" cy="82" r="6" fill="var(--primary)" />
          </g>
          <text className="p1654-no" x="160" y="26" textAnchor="middle" fontSize="11">second backward jump in a row: not allowed</text>
        </svg>
        <div className="p1654-cap">
          <span>A jump forward by a lands on a new cell; the grey cells are forbidden and cannot be entered</span>
          <span>A jump backward by b is allowed only if the previous jump was forward</span>
          <span>Search by BFS over (position, last jump backward?) to find the fewest jumps to home</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: the minimum number of jumps from 0 to home.</div>
      </div>
    </>
  )
}
