// Unique scene for Problem 147: the linked list as value|next boxes, with the dummy head and the
// prev, cur and pos pointers. Nodes up to prev are the sorted prefix. It reads only the frame it is given.
const NODE_W = 74
const NODE_H = 52
const GAP = 54
const START_X = 120
const NODE_Y = 96
const PREFIX_TOP = 8

function PointerBadge({ label, x, className }) {
  return <g className={className}>
    <rect x={x - 22} y={PREFIX_TOP + 18} width={44} height={18} rx={4} />
    <text x={x} y={PREFIX_TOP + 31} textAnchor="middle">{label}</text>
    <line x1={x} y1={PREFIX_TOP + 36} x2={x} y2={NODE_Y - 4} />
  </g>
}

export default function InsertionSortListScene({ run, step }) {
  const nodes = step.list
  const width = Math.max(420, START_X + nodes.length * (NODE_W + GAP) + 40)
  const x = index => START_X + index * (NODE_W + GAP)
  const indexOf = id => (id === null || id === undefined || id === 'dummy' ? -1 : nodes.findIndex(node => node.id === id))
  const prevIndex = indexOf(step.prevId)
  const curIndex = indexOf(step.curId)
  const posIndex = step.posId === 'dummy' ? -2 : indexOf(step.posId)
  const posX = posIndex === -2 ? 56 : posIndex >= 0 ? x(posIndex) + NODE_W / 2 : null
  const sorted = nodes.slice(0, step.sortedCount).map(node => node.value)
  const remaining = nodes.slice(step.sortedCount).map(node => node.value)
  return <div className="isl-scene">
    <svg width="100%" viewBox={`0 0 ${width} 170`} className="isl-svg" role="img" aria-label="Linked list with dummy head and pointers">
      <defs>
        <marker id="isl-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L0,8 L8,4 z" /></marker>
      </defs>
      <g className="isl-dummy">
        <rect x={24} y={NODE_Y} width={64} height={NODE_H} rx={8} />
        <text x={56} y={NODE_Y + 22} textAnchor="middle">dummy</text>
        <text x={56} y={NODE_Y + 40} textAnchor="middle" className="isl-strong">0</text>
        {nodes.length > 0 && <line x1={88} y1={NODE_Y + NODE_H / 2} x2={x(0) - 8} y2={NODE_Y + NODE_H / 2} markerEnd="url(#isl-arrow)" />}
      </g>
      {posX !== null && <PointerBadge label="pos" x={posX} className="isl-pos" />}
      {nodes.map((node, index) => {
        const isSorted = index < step.sortedCount
        const cls = ['isl-node', isSorted ? 'isl-node--sorted' : 'isl-node--remaining', index === curIndex ? 'isl-node--cur' : ''].join(' ')
        return <g key={node.id}>
          {index < nodes.length - 1 && <line x1={x(index) + NODE_W} y1={NODE_Y + NODE_H / 2} x2={x(index + 1) - 8} y2={NODE_Y + NODE_H / 2} markerEnd="url(#isl-arrow)" />}
          <rect x={x(index)} y={NODE_Y} width={NODE_W} height={NODE_H} rx={8} className={cls} />
          <line x1={x(index) + 49} y1={NODE_Y} x2={x(index) + 49} y2={NODE_Y + NODE_H} className="isl-divider" />
          <text x={x(index) + 24} y={NODE_Y + 32} textAnchor="middle" className="isl-strong">{node.value}</text>
          <text x={x(index) + 61} y={NODE_Y + 31} textAnchor="middle" className="isl-small">next</text>
          <text x={x(index) + NODE_W / 2} y={NODE_Y + NODE_H + 16} textAnchor="middle" className="isl-small">#{node.id}</text>
        </g>
      })}
      {prevIndex >= 0 && <PointerBadge label="prev" x={x(prevIndex) + NODE_W / 2} className="isl-prev" />}
      {curIndex >= 0 && <PointerBadge label="cur" x={x(curIndex) + NODE_W / 2} className="isl-cur" />}
      {nodes.length === 0 && <text x={width / 2} y={NODE_Y + 30} textAnchor="middle">empty list</text>}
    </svg>
    <div className="isl-groups">
      <div><span className="isl-label">Sorted prefix</span>
        <div className="isl-chips">{sorted.length ? sorted.map((v, i) => <b key={i} className="isl-chip isl-chip--sorted">{v}</b>) : <em>none</em>}</div></div>
      <div><span className="isl-label">Remaining (unsorted)</span>
        <div className="isl-chips">{remaining.length ? remaining.map((v, i) => <b key={i} className="isl-chip">{v}</b>) : <em>none</em>}</div></div>
    </div>
    <style>{`
      .isl-scene{display:flex;flex-direction:column;gap:12px}
      .isl-svg{max-width:100%;height:auto;font-size:12px;fill:var(--text)}
      .isl-svg rect{fill:var(--surface);stroke:var(--border);stroke-width:1.5}
      .isl-svg line{stroke:var(--text-muted);stroke-width:1.5}
      .isl-svg marker path{fill:var(--text-muted)}
      .isl-node--sorted{fill:#dcfce7!important;stroke:#16a34a!important}
      .isl-node--remaining{fill:var(--surface)}
      .isl-node--cur{stroke:#f59e0b!important;stroke-width:3!important}
      .isl-divider{stroke:var(--border)!important}
      .isl-strong{font-weight:700;font-size:14px}
      .isl-small{font-size:10px;fill:var(--text-muted)}
      .isl-dummy rect{fill:var(--surface2)}
      .isl-prev rect,.isl-prev line{stroke:#16a34a;fill:#dcfce7}
      .isl-cur rect,.isl-cur line{stroke:#f59e0b;fill:#fef3c7}
      .isl-pos rect,.isl-pos line{stroke:#0ea5e9;fill:#e0f2fe}
      .isl-groups{display:grid;gap:8px}
      .isl-label{font-size:12px;font-weight:600}
      .isl-chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;min-height:24px}
      .isl-chip{padding:3px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .isl-chip--sorted{border-color:#16a34a;background:#dcfce7;color:#0f172a;}
      .isl-chips em{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
