// Overview visual for Problem 1474: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1474-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1474-svg{width:100%;max-width:440px;height:auto;display:block}
.p1474-g{opacity:0;animation:p1474-st 8s infinite}
.p1474-d1{animation-delay:2s}.p1474-d2{animation-delay:4s}.p1474-d3{animation-delay:6s}
.p1474-tk{opacity:0;animation:p1474-mv 8s ease-in-out infinite}
.p1474-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1474-cap>div{grid-area:1/1;opacity:0;animation:p1474-st 8s infinite}
.p1474-cap>div:nth-child(2){animation-delay:2s}.p1474-cap>div:nth-child(3){animation-delay:4s}.p1474-cap>div:nth-child(4){animation-delay:6s}
.p1474-goal{color:var(--text);font-weight:600;text-align:center}
.p1474-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1474-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1474-b{fill:var(--surface2);stroke:var(--border)}
.p1474-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1474-e{stroke:var(--border);stroke-width:2}
.p1474-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1474-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1474-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1474-g,.p1474-cap>div,.p1474-tk,.p1474-cur,.p1474-a,.p1474-bb{animation:none!important}.p1474-cap>div{opacity:0}.p1474-cap>div:last-child{opacity:1}.p1474-g{opacity:0}.p1474-g.p1474-d3{opacity:1}.p1474-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const vals = [5, 2, 7, 3, 9, 4]
  const cx = i => 40 + i * 50
  return (
    <>
      <style>{CSS}</style>
      <div className="p1474-wrap">
        <svg className="p1474-svg" viewBox="0 0 360 150" role="img" aria-label="Keep a block of nodes, delete the next block, and repeat">
          {vals.map((v, i) => (
            <g key={i}>
              {i < 5 && <line x1={cx(i) + 18} y1="80" x2={cx(i + 1) - 18} y2="80" className="p1474-e" />}
              <rect x={cx(i) - 18} y="65" width="36" height="30" rx="6" className="p1474-b" />
              <text x={cx(i)} y="80" className="p1474-t">{v}</text>
            </g>
          ))}
          <g className="p1474-g">
            <rect x="22" y="61" width="86" height="38" rx="8" className="p1474-h" />
            <text x="180" y="130" className="p1474-t">keep m = 2 nodes: 5 and 2</text>
          </g>
          <g className="p1474-g p1474-d1">
            <rect x="122" y="61" width="86" height="38" rx="8" className="p1474-h" />
            <path d="M 90 62 Q 165 16 240 62" fill="none" className="p1474-mst" />
            <text x="165" y="22" className="p1474-t">link 2 to 9</text>
            <text x="180" y="130" className="p1474-t">delete n = 2 nodes: 7 and 3</text>
          </g>
          <g className="p1474-g p1474-d2">
            <rect x="222" y="61" width="86" height="38" rx="8" className="p1474-h" />
            <text x="180" y="130" className="p1474-t">keep the next m = 2 nodes: 9 and 4</text>
          </g>
          <g className="p1474-g p1474-d3">
            <text x="180" y="130" className="p1474-t">result: 5, 2, 9, 4</text>
          </g>
        </svg>
        <div className="p1474-cap">
          <div>Keep the first two nodes, 5 and 2</div>
          <div>Skip the next two, 7 and 3, and link 2 straight to 9</div>
          <div>Keep the next two, 9 and 4</div>
          <div>Return the kept nodes in order: 5, 2, 9, 4</div>
        </div>
        <div className="p1474-goal">Goal: keep m nodes, delete n after them, and repeat until the list ends</div>
      </div>
    </>
  )
}
