// Overview visual for 1506: the root is the only node that never appears as a child.
const CSS = `.p1506-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1506-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1506-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1506-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1506-a{opacity:1;animation:p1506-ka 9s infinite}
.p1506-b{opacity:0;animation:p1506-kb 9s infinite}
.p1506-c{opacity:0;animation:p1506-kc 9s infinite}
.p1506-root{animation:p1506-kc 9s infinite;opacity:0}
@keyframes p1506-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1506-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1506-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1506-wrap *{animation:none!important}.p1506-b,.p1506-c,.p1506-root{opacity:0!important}}`

const nodes = [
  { id: 1, x: 160, y: 22 },
  { id: 2, x: 90, y: 70 },
  { id: 3, x: 160, y: 70 },
  { id: 4, x: 230, y: 70 },
  { id: 5, x: 90, y: 118 },
]
const edges = [[1, 2], [1, 3], [1, 4], [2, 5]]
const byId = Object.fromEntries(nodes.map(n => [n.id, n]))

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1506-wrap">
        <svg viewBox="0 0 320 140" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Small N-ary tree with root 1 and children 2, 3, 4 and a grandchild 5">
          {edges.map(([p, c]) => (
            <line key={`${p}-${c}`} x1={byId[p].x} y1={byId[p].y} x2={byId[c].x} y2={byId[c].y} stroke="var(--border)" strokeWidth="2" />
          ))}
          {nodes.map(n => (
            <g key={n.id}>
              <circle className={n.id === 1 ? 'p1506-root' : undefined} cx={n.x} cy={n.y} r="16" fill="none" stroke="#f59e0b" strokeWidth="3" />
              <circle cx={n.x} cy={n.y} r="13" fill={n.id === 1 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill={n.id === 1 ? '#fff' : 'var(--text)'} fontSize="12">{n.id}</text>
            </g>
          ))}
          <text x="10" y="138" fill="var(--text-dim)" fontSize="10">Node list is shuffled; only the root is never listed as a child.</text>
        </svg>
        <div className="p1506-cap">
          <span className="p1506-a">Every node value appears once in the list, so XOR all of them</span>
          <span className="p1506-b">Each child entry also appears once: XOR 2, 3, 4 and 5 as well</span>
          <span className="p1506-c">Values that are both a node and a child cancel out, so only the root 1 survives</span>
        </div>
        <div className="p1506-goal">Goal: find the one node no other node lists as a child.</div>
      </div>
    </>
  )
}
