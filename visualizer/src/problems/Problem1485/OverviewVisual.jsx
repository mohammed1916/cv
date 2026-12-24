// Overview visual for Problem 1485: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1485-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1485-svg{width:100%;max-width:440px;height:auto;display:block}
.p1485-g{opacity:0;animation:p1485-st 8s infinite}
.p1485-d1{animation-delay:2s}.p1485-d2{animation-delay:4s}.p1485-d3{animation-delay:6s}
.p1485-tk{opacity:0;animation:p1485-mv 8s ease-in-out infinite}
.p1485-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1485-cap>div{grid-area:1/1;opacity:0;animation:p1485-st 8s infinite}
.p1485-cap>div:nth-child(2){animation-delay:2s}.p1485-cap>div:nth-child(3){animation-delay:4s}.p1485-cap>div:nth-child(4){animation-delay:6s}
.p1485-goal{color:var(--text);font-weight:600;text-align:center}
.p1485-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1485-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1485-b{fill:var(--surface2);stroke:var(--border)}
.p1485-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1485-e{stroke:var(--border);stroke-width:2}
.p1485-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1485-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1485-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1485-g,.p1485-cap>div,.p1485-tk,.p1485-cur,.p1485-a,.p1485-bb{animation:none!important}.p1485-cap>div{opacity:0}.p1485-cap>div:last-child{opacity:1}.p1485-g{opacity:0}.p1485-g.p1485-d3{opacity:1}.p1485-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1485-wrap">
        <svg className="p1485-svg" viewBox="0 0 360 250" role="img" aria-label="A map from original nodes to copies lets random pointers reuse one copy">
          <line x1="100" y1="50" x2="240" y2="50" className="p1485-e" />
          <path d="M 250 40 Q 170 4 104 40" fill="none" className="p1485-e" strokeDasharray="4 3" />
          <circle cx="100" cy="50" r="16" className="p1485-b" />
          <text x="100" y="50" className="p1485-t">A</text>
          <circle cx="240" cy="50" r="16" className="p1485-b" />
          <text x="240" y="50" className="p1485-t">B</text>
          <text x="180" y="110" className="p1485-t">map: {'{}'}</text>
          <g className="p1485-g p1485-d1">
            <line x1="100" y1="66" x2="100" y2="154" className="p1485-h" strokeDasharray="4 3" />
            <circle cx="100" cy="170" r="16" className="p1485-h" />
            <text x="100" y="170" className="p1485-t">A'</text>
            <text x="180" y="110" className="p1485-t">map: A to A'</text>
          </g>
          <g className="p1485-g p1485-d2">
            <circle cx="240" cy="170" r="16" className="p1485-h" />
            <text x="240" y="170" className="p1485-t">B'</text>
            <path d="M 250 160 Q 170 124 104 160" fill="none" className="p1485-mst" strokeDasharray="4 3" />
            <text x="180" y="112" className="p1485-t">B's random reuses A'</text>
          </g>
          <g className="p1485-g p1485-d3">
            <line x1="116" y1="170" x2="224" y2="170" className="p1485-mst" />
            <text x="180" y="226" className="p1485-t">links copied: A' to B', return A'</text>
          </g>
        </svg>
        <div className="p1485-cap">
          <div>Start with an empty map and the original nodes A and B</div>
          <div>Copy A into A' and record A to A' in the map</div>
          <div>Copy B; its random pointer finds A in the map, so reuse A'</div>
          <div>Wire the left, right and random links, then return A'</div>
        </div>
        <div className="p1485-goal">Goal: a deep copy where every original node has exactly one copy</div>
      </div>
    </>
  )
}
