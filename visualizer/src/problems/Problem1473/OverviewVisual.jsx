// Overview visual for Problem 1473: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1473-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1473-svg{width:100%;max-width:440px;height:auto;display:block}
.p1473-g{opacity:0;animation:p1473-st 8s infinite}
.p1473-d1{animation-delay:2s}.p1473-d2{animation-delay:4s}.p1473-d3{animation-delay:6s}
.p1473-tk{opacity:0;animation:p1473-mv 8s ease-in-out infinite}
.p1473-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1473-cap>div{grid-area:1/1;opacity:0;animation:p1473-st 8s infinite}
.p1473-cap>div:nth-child(2){animation-delay:2s}.p1473-cap>div:nth-child(3){animation-delay:4s}.p1473-cap>div:nth-child(4){animation-delay:6s}
.p1473-goal{color:var(--text);font-weight:600;text-align:center}
.p1473-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1473-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1473-b{fill:var(--surface2);stroke:var(--border)}
.p1473-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1473-e{stroke:var(--border);stroke-width:2}
.p1473-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1473-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1473-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1473-g,.p1473-cap>div,.p1473-tk,.p1473-cur,.p1473-a,.p1473-bb{animation:none!important}.p1473-cap>div{opacity:0}.p1473-cap>div:last-child{opacity:1}.p1473-g{opacity:0}.p1473-g.p1473-d3{opacity:1}.p1473-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const rows = [{ c: 'R', y: 70 }, { c: 'G', y: 120 }, { c: 'B', y: 170 }]
  const cols = [150, 220, 290]
  const vals = [[2, 4, 3], [5, 6, 4], [7, 5, 6]]
  const cell = (ci, ri, extra) => (
    <rect key={'h' + ci + ri} x={cols[ci] - 28} y={rows[ri].y - 18} width="56" height="36" rx="5" {...extra} />
  )
  return (
    <>
      <style>{CSS}</style>
      <div className="p1473-wrap">
        <svg className="p1473-svg" viewBox="0 0 360 215" role="img" aria-label="A grid of houses by colours fills one house column at a time">
          {cols.map((x, i) => <text key={'h' + i} x={x} y="36" className="p1473-l">house {i + 1}</text>)}
          {rows.map(r => <text key={'r' + r.c} x="40" y={r.y} className="p1473-t">{r.c}</text>)}
          {rows.flatMap((r, ri) => cols.map((x, ci) => (
            <rect key={ci + '-' + ri} x={x - 28} y={r.y - 18} width="56" height="36" rx="5" className="p1473-b" />
          )))}
          {vals.map((col, ci) => (
            <g key={'g' + ci} className={`p1473-g p1473-d${ci}`}>
              {col.map((v, ri) => (
                <g key={ri}>
                  {cell(ci, ri, { className: 'p1473-h' })}
                  <text x={cols[ci]} y={rows[ri].y} className="p1473-t">{v}</text>
                </g>
              ))}
              {ci === 1 && <line x1="178" y1="70" x2="192" y2="120" className="p1473-mst" />}
            </g>
          ))}
          <g className="p1473-g p1473-d3">
            <rect x="262" y="152" width="56" height="36" rx="5" className="p1473-mst" fill="none" />
            <text x="180" y="208" className="p1473-t">answer: cheapest end cell with the target count</text>
          </g>
        </svg>
        <div className="p1473-cap">
          <div>House 1: each colour costs its paint price</div>
          <div>House 2: colour c takes the cheapest other colour from house 1</div>
          <div>House 3: same rule, while the neighbourhood count grows</div>
          <div>Answer: the smallest final cell with exactly the target count</div>
        </div>
        <div className="p1473-goal">Goal: the cheapest painting that makes the target neighbourhood count</div>
      </div>
    </>
  )
}
