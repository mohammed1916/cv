// Overview visual: move subtree p under q when q sits inside p. First lift q into p's old slot, then hang p under q.
const CSS = `.p1516-g{opacity:0;animation:p1516-win 12s infinite}
.p1516-a{animation-delay:0s}.p1516-b{animation-delay:3s}.p1516-c{animation-delay:6s}.p1516-d{animation-delay:9s}
@keyframes p1516-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1516-edge{stroke:var(--border);stroke-width:2}
.p1516-node{fill:var(--surface2);stroke:var(--border);stroke-width:2}
.p1516-hi{stroke:var(--primary);stroke-width:3}
.p1516-nt{fill:var(--text);font:600 12px monospace;text-anchor:middle}
.p1516-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1516-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1516-g{animation:none!important;opacity:0}.p1516-final{opacity:1!important}}`

const Node = ({ x, y, label, hi }) => (
  <g>
    <circle className={hi ? 'p1516-node p1516-hi' : 'p1516-node'} cx={x} cy={y} r={15} />
    <text className="p1516-nt" x={x} y={y + 4}>{label}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 200" width="100%" role="img" aria-label="Moving node p under node q inside its subtree">
        <g className="p1516-g p1516-a">
          <line className="p1516-edge" x1={150} y1={30} x2={80} y2={90} />
          <line className="p1516-edge" x1={150} y1={30} x2={220} y2={90} />
          <line className="p1516-edge" x1={220} y1={90} x2={220} y2={150} />
          <line className="p1516-edge" x1={220} y1={150} x2={260} y2={180} />
          <Node x={150} y={30} label="1" />
          <Node x={80} y={90} label="2" />
          <Node x={220} y={90} label="p=3" hi />
          <Node x={220} y={150} label="q=4" hi />
          <text className="p1516-cap" x={150} y={190}>q is inside p's subtree, so a direct move would lose it</text>
        </g>
        <g className="p1516-g p1516-b">
          <line className="p1516-edge" x1={150} y1={30} x2={80} y2={90} />
          <line className="p1516-edge" x1={150} y1={30} x2={220} y2={90} />
          <Node x={150} y={30} label="1" />
          <Node x={80} y={90} label="2" />
          <Node x={220} y={90} label="q=4" hi />
          <Node x={220} y={150} label="p=3" />
          <text className="p1516-cap" x={150} y={190}>Step 1: move q up into p's old slot under node 1</text>
        </g>
        <g className="p1516-g p1516-c">
          <line className="p1516-edge" x1={150} y1={30} x2={80} y2={90} />
          <line className="p1516-edge" x1={150} y1={30} x2={220} y2={90} />
          <Node x={150} y={30} label="1" />
          <Node x={80} y={90} label="2" />
          <Node x={220} y={90} label="q=4" />
          <Node x={220} y={150} label="p=3" hi />
          <text className="p1516-cap" x={150} y={190}>Step 2: p's subtree is now only p, so it can be detached</text>
        </g>
        <g className="p1516-g p1516-d p1516-final">
          <line className="p1516-edge" x1={150} y1={30} x2={80} y2={90} />
          <line className="p1516-edge" x1={150} y1={30} x2={220} y2={90} />
          <line className="p1516-edge" x1={220} y1={90} x2={220} y2={150} />
          <Node x={150} y={30} label="1" />
          <Node x={80} y={90} label="2" />
          <Node x={220} y={90} label="q=4" hi />
          <Node x={220} y={150} label="p=3" />
          <text className="p1516-cap" x={150} y={190}>Step 3: hang p under q; every node is still in the tree</text>
        </g>
      </svg>
    </>
  )
}
