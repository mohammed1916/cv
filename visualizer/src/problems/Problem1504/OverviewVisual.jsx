// Overview visual for 1504: column heights per row, then count rectangles ending on each row with a shortest-column sweep.
const CSS = `.p1504-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1504-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1504-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1504-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1504-a{opacity:1;animation:p1504-ka 9s infinite}
.p1504-b{opacity:0;animation:p1504-kb 9s infinite}
.p1504-c{opacity:0;animation:p1504-kc 9s infinite}
@keyframes p1504-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1504-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1504-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1504-wrap *{animation:none!important}.p1504-b,.p1504-c{opacity:0!important}}`

const grid = [[1, 1, 0], [1, 1, 1]]
const heights = [2, 2, 1]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1504-wrap">
        <svg viewBox="0 0 330 150" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Two-row binary grid with the bottom row column heights 2, 2, 1">
          {grid.map((row, r) => row.map((v, c) => (
            <g key={`${r}-${c}`}>
              <rect x={40 + c * 60} y={10 + r * 40} width={52} height={32} rx={5} fill={v ? 'var(--primary)' : 'var(--surface2)'} opacity={v ? 0.75 : 1} stroke="var(--border)" />
              <text x={66 + c * 60} y={31 + r * 40} textAnchor="middle" fill="var(--text)" fontSize="12">{v}</text>
            </g>
          )))}
          <rect className="p1504-b" x="36" y="10" width="112" height="72" rx="6" fill="none" stroke="#f59e0b" strokeWidth="2" />
          {heights.map((h, c) => (
            <text key={c} x={66 + c * 60} y="104" textAnchor="middle" fill="var(--text-dim)" fontSize="11">height {h}</text>
          ))}
          <text className="p1504-c" x="10" y="140" fill="var(--text)" fontSize="12">Total all-one rectangles across the rows: 12</text>
        </svg>
        <div className="p1504-cap">
          <span className="p1504-a">Heights count the ones that run upward in each column: 2, 2, 1 on the bottom row</span>
          <span className="p1504-b">With the right edge at column 1 and the shortest column 2, there are 2 + 2 rectangles</span>
          <span className="p1504-c">Repeat for every row and add the counts</span>
        </div>
        <div className="p1504-goal">Goal: count every all-ones rectangle in the grid.</div>
      </div>
    </>
  )
}
