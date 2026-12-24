// Overview visual for 1660: walk level by level; a right pointer that lands on a node already at this depth marks the defect; detach that node.
const CSS = `.p1660-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1660-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1660-cap>span{grid-area:1/1;animation:p1660-k1 12s infinite}
.p1660-cap>span:nth-child(2){animation-name:p1660-k2}
.p1660-cap>span:nth-child(3){animation-name:p1660-k3}
.p1660-bad{animation:p1660-k2 12s infinite;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;fill:none}
.p1660-edge{stroke:var(--border);stroke-width:2}
.p1660-cut{animation:p1660-cut 12s infinite}
.p1660-node{fill:var(--surface2);stroke:var(--border)}
.p1660-hit{animation:p1660-k2 12s infinite;fill:var(--primary);fill-opacity:0.3;stroke:var(--primary)}
.p1660-gone{animation:p1660-k3 12s infinite;fill:none;stroke:var(--text-dim);stroke-dasharray:3 3}
@keyframes p1660-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1660-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1660-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1660-cut{0%,64%{opacity:0}68%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.p1660-wrap *{animation:none!important}.p1660-cap>span:nth-child(n+2){opacity:0}.p1660-cap>span:first-child{opacity:1}.p1660-gone,.p1660-bad,.p1660-hit{opacity:1}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1660-wrap">
        <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Level order walk finds a right pointer that reaches a node already seen at the same depth">
          <line className="p1660-edge" x1="160" y1="28" x2="90" y2="78" />
          <line className="p1660-edge" x1="160" y1="28" x2="230" y2="78" />
          <line className="p1660-edge" x1="90" y1="78" x2="60" y2="128" />
          <path className="p1660-bad" d="M 90 78 Q 160 60 230 78" />
          <circle className="p1660-node" cx="160" cy="28" r="14" />
          <circle className="p1660-node" cx="90" cy="78" r="14" />
          <circle className="p1660-hit" cx="230" cy="78" r="14" />
          <circle className="p1660-node" cx="60" cy="128" r="14" />
          <text x="160" y="32" textAnchor="middle" fontSize="11" fill="var(--text)">1</text>
          <text x="90" y="82" textAnchor="middle" fontSize="11" fill="var(--text)">2</text>
          <text x="230" y="82" textAnchor="middle" fontSize="11" fill="var(--text)">3</text>
          <text x="60" y="132" textAnchor="middle" fontSize="11" fill="var(--text)">4</text>
          <g className="p1660-cut">
            <line x1="176" y1="36" x2="218" y2="66" stroke="var(--primary)" strokeWidth="3" />
            <line x1="218" y1="36" x2="176" y2="66" stroke="var(--primary)" strokeWidth="3" />
          </g>
          <text x="262" y="60" fontSize="10" fill="var(--text-dim)">2 right to 3, same depth</text>
        </svg>
        <div className="p1660-cap">
          <span>Walk the tree level by level, left to right, starting from the root</span>
          <span>Node 2's right pointer lands on node 3, which is already at this depth: that is the defect</span>
          <span>Detach the defective node from its parent and serialise the corrected tree</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: remove the one broken link so the tree is valid again.</div>
      </div>
    </>
  )
}
