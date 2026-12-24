// Overview visual for Problem 1476: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1476-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1476-svg{width:100%;max-width:440px;height:auto;display:block}
.p1476-g{opacity:0;animation:p1476-st 8s infinite}
.p1476-d1{animation-delay:2s}.p1476-d2{animation-delay:4s}.p1476-d3{animation-delay:6s}
.p1476-tk{opacity:0;animation:p1476-mv 8s ease-in-out infinite}
.p1476-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1476-cap>div{grid-area:1/1;opacity:0;animation:p1476-st 8s infinite}
.p1476-cap>div:nth-child(2){animation-delay:2s}.p1476-cap>div:nth-child(3){animation-delay:4s}.p1476-cap>div:nth-child(4){animation-delay:6s}
.p1476-goal{color:var(--text);font-weight:600;text-align:center}
.p1476-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1476-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1476-b{fill:var(--surface2);stroke:var(--border)}
.p1476-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1476-e{stroke:var(--border);stroke-width:2}
.p1476-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1476-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1476-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1476-g,.p1476-cap>div,.p1476-tk,.p1476-cur,.p1476-a,.p1476-bb{animation:none!important}.p1476-cap>div{opacity:0}.p1476-cap>div:last-child{opacity:1}.p1476-g{opacity:0}.p1476-g.p1476-d3{opacity:1}.p1476-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
  return (
    <>
      <style>{CSS}</style>
      <div className="p1476-wrap">
        <svg className="p1476-svg" viewBox="0 0 360 230" role="img" aria-label="A grid where block updates overwrite cells and single reads return the newest value">
          {grid.flatMap((row, r) => row.map((v, c) => (
            <g key={r + '-' + c}>
              <rect x={80 + 62 * c} y={40 + 46 * r} width="56" height="40" rx="5" className="p1476-b" />
              <text x={108 + 62 * c} y={60 + 46 * r} className="p1476-t">{v}</text>
            </g>
          )))}
          <g className="p1476-g">
            <rect x="80" y="40" width="118" height="86" rx="6" className="p1476-h" />
            <text x="180" y="222" className="p1476-t">update rows 0-1, cols 0-1 to 7</text>
          </g>
          <g className="p1476-g p1476-d1">
            <rect x="80" y="40" width="118" height="86" rx="6" className="p1476-h" />
            <text x="180" y="222" className="p1476-t">the block now reads 7</text>
          </g>
          <g className="p1476-g p1476-d2">
            <rect x="80" y="86" width="56" height="40" rx="5" className="p1476-mst" fill="none" />
            <text x="180" y="222" className="p1476-t">getValue(1, 0) reads the newest update: 7</text>
          </g>
          <g className="p1476-g p1476-d3">
            <rect x="142" y="86" width="118" height="86" rx="6" className="p1476-h" />
            <text x="180" y="222" className="p1476-t">later update to 5 covers the overlap: getValue(1, 1) = 5</text>
          </g>
        </svg>
        <div className="p1476-cap">
          <div>Start with the original grid of values</div>
          <div>An update overwrites every cell in its block with the new value</div>
          <div>A read returns the value from the most recent covering update</div>
          <div>A later overlapping update wins where the blocks meet</div>
        </div>
        <div className="p1476-goal">Goal: answer each cell read with the newest update that covers that cell</div>
      </div>
    </>
  )
}
