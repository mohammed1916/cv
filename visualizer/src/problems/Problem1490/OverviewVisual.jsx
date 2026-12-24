// Overview visual for Problem 1490: its own operations, animated in four looping steps. Reduced motion shows the final state.
const CSS = `
.p1490-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.p1490-svg{width:100%;max-width:440px;height:auto;display:block}
.p1490-g{opacity:0;animation:p1490-st 8s infinite}
.p1490-d1{animation-delay:2s}.p1490-d2{animation-delay:4s}.p1490-d3{animation-delay:6s}
.p1490-tk{opacity:0;animation:p1490-mv 8s ease-in-out infinite}
.p1490-cap{display:grid;text-align:center;color:var(--text-dim);min-height:36px}
.p1490-cap>div{grid-area:1/1;opacity:0;animation:p1490-st 8s infinite}
.p1490-cap>div:nth-child(2){animation-delay:2s}.p1490-cap>div:nth-child(3){animation-delay:4s}.p1490-cap>div:nth-child(4){animation-delay:6s}
.p1490-goal{color:var(--text);font-weight:600;text-align:center}
.p1490-t{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.p1490-l{font:11px sans-serif;fill:var(--text-dim);text-anchor:middle}
.p1490-b{fill:var(--surface2);stroke:var(--border)}
.p1490-h{fill:color-mix(in srgb,var(--primary) 22%,transparent);stroke:var(--primary)}
.p1490-e{stroke:var(--border);stroke-width:2}
.p1490-mst{stroke:var(--primary);stroke-width:3}
@keyframes p1490-st{0%{opacity:1}25%,100%{opacity:0}}
@keyframes p1490-mv{0%{transform:translate(0,0);opacity:0}4%{opacity:1}25%,92%{transform:translate(var(--dx),var(--dy));opacity:1}96%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}
@media (prefers-reduced-motion: reduce){.p1490-g,.p1490-cap>div,.p1490-tk,.p1490-cur,.p1490-a,.p1490-bb{animation:none!important}.p1490-cap>div{opacity:0}.p1490-cap>div:last-child{opacity:1}.p1490-g{opacity:0}.p1490-g.p1490-d3{opacity:1}.p1490-tk{opacity:1;transform:translate(var(--dx),var(--dy))}}
`

export default function OverviewVisual() {
  const orig = { R: [90, 30], X: [50, 100], Y: [130, 100], Z: [50, 170] }
  const copy = { R: [270, 30], X: [230, 100], Y: [310, 100], Z: [230, 170] }
  const ln = (p, a, b, cls) => <line x1={p[a][0]} y1={p[a][1]} x2={p[b][0]} y2={p[b][1]} className={cls} />
  const dot = (p, k, cls) => (
    <g key={k + p[k][0]}>
      <circle cx={p[k][0]} cy={p[k][1]} r="14" className={cls} />
      <text x={p[k][0]} y={p[k][1]} className="p1490-t">{k}{cls === 'p1490-h' ? "'" : ''}</text>
    </g>
  )
  return (
    <>
      <style>{CSS}</style>
      <div className="p1490-wrap">
        <svg className="p1490-svg" viewBox="0 0 360 215" role="img" aria-label="An N-ary tree is copied node by node, keeping child order">
          {ln(orig, 'R', 'X', 'p1490-e')}{ln(orig, 'R', 'Y', 'p1490-e')}{ln(orig, 'X', 'Z', 'p1490-e')}
          {Object.keys(orig).map(k => dot(orig, k, 'p1490-b'))}
          <g className="p1490-g p1490-d1">
            {dot(copy, 'R', 'p1490-h')}
            <text x="180" y="210" className="p1490-t">clone the root R into R'</text>
          </g>
          <g className="p1490-g p1490-d2">
            {ln(copy, 'R', 'X', 'p1490-mst')}{ln(copy, 'R', 'Y', 'p1490-mst')}
            {dot(copy, 'R', 'p1490-h')}{dot(copy, 'X', 'p1490-h')}{dot(copy, 'Y', 'p1490-h')}
            <text x="180" y="210" className="p1490-t">children cloned in order: X', then Y'</text>
          </g>
          <g className="p1490-g p1490-d3">
            {ln(copy, 'R', 'X', 'p1490-mst')}{ln(copy, 'R', 'Y', 'p1490-mst')}{ln(copy, 'X', 'Z', 'p1490-mst')}
            {dot(copy, 'R', 'p1490-h')}{dot(copy, 'X', 'p1490-h')}{dot(copy, 'Y', 'p1490-h')}{dot(copy, 'Z', 'p1490-h')}
            <text x="180" y="210" className="p1490-t">copy has the same values and child order</text>
          </g>
        </svg>
        <div className="p1490-cap">
          <div>Start from the original tree R with children X and Y, and X having Z</div>
          <div>Create the copy of the root first</div>
          <div>Clone each child in order, attaching it to its parent copy</div>
          <div>Clone the deeper node, then return the root copy</div>
        </div>
        <div className="p1490-goal">Goal: a new tree with the same values and the same child order, sharing no nodes</div>
      </div>
    </>
  )
}
