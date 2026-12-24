// Overview visual for 1666: walk from the new root up its old parent chain, reversing each parent link and keeping off-path children.
const CSS = `.p1666-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1666-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1666-cap>span{grid-area:1/1;animation:p1666-k1 12s infinite}
.p1666-cap>span:nth-child(2){animation-name:p1666-k2}
.p1666-cap>span:nth-child(3){animation-name:p1666-k3}
.p1666-e1{animation:p1666-k1 12s infinite}
.p1666-e2{animation:p1666-k2 12s infinite}
.p1666-e3{animation:p1666-k3 12s infinite}
.p1666-new{animation:p1666-k3 12s infinite}
.p1666-edge{stroke:var(--border);stroke-width:2}
.p1666-flip{stroke:var(--primary);stroke-width:2.5}
.p1666-node{fill:var(--surface2);stroke:var(--border)}
.p1666-hi{fill:var(--primary);fill-opacity:0.3;stroke:var(--primary)}
@keyframes p1666-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1666-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1666-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.p1666-wrap *{animation:none!important}.p1666-cap>span:nth-child(n+2){opacity:0}.p1666-cap>span:first-child{opacity:1}.p1666-e1,.p1666-e2,.p1666-e3,.p1666-new{opacity:1}}`

const N = (x, y, label, cls = 'p1666-node') => (
  <g key={label + x + y}>
    <circle className={cls} cx={x} cy={y} r="14" />
    <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="var(--text)">{label}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1666-wrap">
        <svg viewBox="0 0 320 170" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Reverse the parent links along the path from the new root up to the old root; off-path children stay">
          {/* old chain: root 1 -> 3 -> 7 (leaf), 3 also has child 5 */}
          <g className="p1666-e1">
            {N(160, 26, '1', 'p1666-hi')}
            {N(100, 84, '3')}
            {N(40, 142, '7', 'p1666-hi')}
            {N(160, 142, '5')}
            <line className="p1666-edge" x1="160" y1="40" x2="104" y2="72" />
            <line className="p1666-edge" x1="100" y1="98" x2="46" y2="130" />
            <line className="p1666-edge" x1="100" y1="98" x2="152" y2="130" />
          </g>
          {/* step 2: 7 becomes root and 3 hangs below it; 5 stays under 3 */}
          <g className="p1666-e2">
            {N(40, 26, '7', 'p1666-hi')}
            {N(120, 84, '3')}
            {N(200, 142, '5')}
            {N(230, 26, '1')}
            <line className="p1666-flip" x1="40" y1="40" x2="104" y2="72" />
            <line className="p1666-edge" x1="120" y1="98" x2="200" y2="130" />
          </g>
          {/* step 3: 1 is reattached under 3, so the chain is fully reversed */}
          <g className="p1666-e3">
            {N(40, 26, '7', 'p1666-hi')}
            {N(120, 84, '3')}
            {N(200, 142, '5')}
            {N(230, 26, '1')}
            <line className="p1666-flip" x1="40" y1="40" x2="104" y2="72" />
            <line className="p1666-flip" x1="230" y1="40" x2="136" y2="72" />
            <line className="p1666-edge" x1="120" y1="98" x2="200" y2="130" />
          </g>
        </svg>
        <div className="p1666-cap">
          <span>Old chain from the leaf up: leaf 7, parent 3, root 1; node 3 also keeps child 5</span>
          <span>Make the leaf the root and point 3 at it: the link 7 to 3 is reversed</span>
          <span>Reverse 1 to 3 as well; 5 stays attached to 3, so no subtree is lost</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: the same tree, rooted at the given node.</div>
      </div>
    </>
  )
}
