// Overview visual for Problem 1478: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1478-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1478-svg{width:100%;max-width:440px;height:auto;display:block}
.p1478-g{opacity:0;animation:p1478-st 8s infinite}
.p1478-d1{animation-delay:2s}.p1478-d2{animation-delay:4s}.p1478-d3{animation-delay:6s}
.p1478-tk{opacity:0;animation:p1478-mv 8s ease-in-out infinite}
.p1478-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1478-cap>div{grid-area:1/1;opacity:0;animation:p1478-st 8s infinite}
.p1478-cap>div:nth-child(2){animation-delay:2s}.p1478-cap>div:nth-child(3){animation-delay:4s}.p1478-cap>div:nth-child(4){animation-delay:6s}
.p1478-goal{color:var(--text);font-weight:600;text-align:center}
.p1478-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1478-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1478-b{fill:var(--surface2);stroke:var(--border)}
.p1478-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1478-e{stroke:var(--border);stroke-width:2}
.p1478-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1478-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1478-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1478-g,.p1478-cap>div,.p1478-tk,.p1478-cur,.p1478-a,.p1478-bb{animation:none!important}.p1478-cap>div{opacity:0}.p1478-cap>div:last-child{opacity:1}.p1478-g{opacity:0}.p1478-g.p1478-d3{opacity:1}.p1478-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const houses = [1, 4, 5, 9]
  const px = p => 20 + p * 32
  return (
    <>
      <style>{CSS}</style>
      <div className="p1478-wrap">
        <svg className="p1478-svg" viewBox="0 0 360 170" role="img" aria-label="Houses on a line share mailboxes placed at the middle house of each group">
          <line x1="20" y1="110" x2="340" y2="110" className="p1478-e" />
          {houses.map(h => (
            <g key={h}>
              <circle cx={px(h)} cy="110" r="6" className="p1478-h" />
              <text x={px(h)} y="134" className="p1478-l">{h}</text>
            </g>
          ))}
          <g className="p1478-g">
            <text x="180" y="30" className="p1478-t">sorted houses: 1, 4, 5, 9</text>
          </g>
          <g className="p1478-g p1478-d1">
            <rect x={px(1) - 10} y="70" width={px(5) - px(1) + 20} height="70" rx="8" className="p1478-h" />
            <rect x={px(4) - 8} y="84" width="16" height="12" className="p1478-mst" />
            <text x="180" y="30" className="p1478-t">range 1 to 5, mailbox at 4: 3 + 0 + 1 = 4</text>
          </g>
          <g className="p1478-g p1478-d2">
            <rect x={px(9) - 10} y="70" width="20" height="70" rx="8" className="p1478-h" />
            <rect x={px(9) - 8} y="84" width="16" height="12" className="p1478-mst" />
            <text x="180" y="30" className="p1478-t">house 9 gets its own mailbox: cost 0</text>
          </g>
          <g className="p1478-g p1478-d3">
            <text x="180" y="30" className="p1478-t">total minimum distance = 4</text>
            <text x="180" y="158" className="p1478-l">the DP chooses where the groups split</text>
          </g>
        </svg>
        <div className="p1478-cap">
          <div>Sort the houses on the line: 1, 4, 5, 9</div>
          <div>Serve houses 1, 4 and 5 from the middle house 4</div>
          <div>House 9 is cheapest with a mailbox of its own</div>
          <div>The smallest total walking distance is 4</div>
        </div>
        <div className="p1478-goal">Goal: split the sorted houses into groups, each served from its median</div>
      </div>
    </>
  )
}
