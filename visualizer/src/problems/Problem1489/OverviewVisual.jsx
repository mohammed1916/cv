// Overview visual for Problem 1489: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1489-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1489-svg{width:100%;max-width:440px;height:auto;display:block}
.p1489-g{opacity:0;animation:p1489-st 8s infinite}
.p1489-d1{animation-delay:2s}.p1489-d2{animation-delay:4s}.p1489-d3{animation-delay:6s}
.p1489-tk{opacity:0;animation:p1489-mv 8s ease-in-out infinite}
.p1489-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1489-cap>div{grid-area:1/1;opacity:0;animation:p1489-st 8s infinite}
.p1489-cap>div:nth-child(2){animation-delay:2s}.p1489-cap>div:nth-child(3){animation-delay:4s}.p1489-cap>div:nth-child(4){animation-delay:6s}
.p1489-goal{color:var(--text);font-weight:600;text-align:center}
.p1489-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1489-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1489-b{fill:var(--surface2);stroke:var(--border)}
.p1489-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1489-e{stroke:var(--border);stroke-width:2}
.p1489-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1489-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1489-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1489-g,.p1489-cap>div,.p1489-tk,.p1489-cur,.p1489-a,.p1489-bb{animation:none!important}.p1489-cap>div{opacity:0}.p1489-cap>div:last-child{opacity:1}.p1489-g{opacity:0}.p1489-g.p1489-d3{opacity:1}.p1489-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const N = { A: [60, 50], B: [300, 50], C: [300, 160], D: [60, 160] }
  const line = (a, b, cls) => <line x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} className={cls} />
  return (
    <>
      <style>{CSS}</style>
      <div className="p1489-wrap">
        <svg className="p1489-svg" viewBox="0 0 360 210" role="img" aria-label="Test each edge by removing it or forcing it into the minimum spanning tree">
          {line('A', 'B', 'p1489-e')}{line('B', 'C', 'p1489-e')}{line('C', 'D', 'p1489-e')}{line('D', 'A', 'p1489-e')}{line('A', 'C', 'p1489-e')}
          {Object.entries(N).map(([k, [x, y]]) => (
            <g key={k}>
              <circle cx={x} cy={y} r="14" className="p1489-b" />
              <text x={x} y={y} className="p1489-t">{k}</text>
            </g>
          ))}
          <g className="p1489-g">
            {line('A', 'B', 'p1489-mst')}{line('B', 'C', 'p1489-mst')}{line('C', 'D', 'p1489-mst')}
            <text x="180" y="200" className="p1489-t">base MST weight 6 (AB 1, BC 2, CD 3)</text>
          </g>
          <g className="p1489-g p1489-d1">
            {line('B', 'C', 'p1489-mst')}{line('C', 'D', 'p1489-mst')}{line('D', 'A', 'p1489-mst')}
            <text x="180" y="200" className="p1489-t">remove AB: 2 + 3 + 4 = 9 is above 6, so AB is critical</text>
          </g>
          <g className="p1489-g p1489-d2">
            {line('D', 'A', 'p1489-mst')}{line('A', 'B', 'p1489-mst')}{line('B', 'C', 'p1489-mst')}
            <text x="180" y="200" className="p1489-t">force DA: 4 + 1 + 2 = 7 is above 6, so DA is not pseudo</text>
          </g>
          <g className="p1489-g p1489-d3">
            <text x="180" y="200" className="p1489-t">critical: AB, BC, CD. pseudo-critical: none</text>
          </g>
        </svg>
        <div className="p1489-cap">
          <div>Run Kruskal once: the base tree uses AB, BC and CD</div>
          <div>Remove a tree edge: the total rises, so that edge is critical</div>
          <div>Force a non-tree edge in: if the total stays 6 it is pseudo-critical</div>
          <div>Each edge is classified by these two tests</div>
        </div>
        <div className="p1489-goal">Goal: label every edge as critical, pseudo-critical or neither</div>
      </div>
    </>
  )
}
