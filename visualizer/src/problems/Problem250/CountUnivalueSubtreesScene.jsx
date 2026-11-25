// Unique scene for Problem 250: the binary tree in heap layout, each node coloured by its
// subtree status, with the running count. It reads only the frame it is given.
const RADIUS = 16
const WIDTH = 520
const ROW_GAP = 62
const FILL = { empty: '#f3f4f6', pending: '#e5e7eb', visiting: '#bfdbfe', uni: '#86efac', mixed: '#fecaca' }

function depthOf(index) {
  return Math.floor(Math.log2(index + 1))
}

export default function CountUnivalueSubtreesScene({ run, step }) {
  const values = run.input
  const n = values.length
  const levels = n ? depthOf(n - 1) + 1 : 1
  const height = 28 + (levels - 1) * ROW_GAP + 28
  const position = i => {
    const depth = depthOf(i)
    const slots = 2 ** depth
    const offset = i + 1 - slots
    return { x: ((offset + 0.5) / slots) * WIDTH, y: 28 + depth * ROW_GAP }
  }
  const present = i => i < n && values[i] !== null

  return <div className="cus-scene">
    <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label="Binary tree; green subtrees are univalue, red are not">
      {values.map((value, i) => {
        if (i === 0 || !present(i) || !present((i - 1) >> 1)) return null
        const from = position((i - 1) >> 1)
        const to = position(i)
        return <line key={`edge-${i}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="#94a3b8" strokeWidth="1.5" />
      })}
      {values.map((value, i) => {
        const { x, y } = position(i)
        const status = step.status[i] ?? 'empty'
        return <g key={`node-${i}`}>
          <circle cx={x} cy={y} r={RADIUS} fill={FILL[status]} stroke={status === 'visiting' ? '#2563eb' : '#334155'} strokeWidth={status === 'visiting' ? 3 : 1.2} strokeDasharray={value === null ? '4 3' : undefined} />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">{value === null ? '–' : value}</text>
          <text x={x} y={y + RADIUS + 12} textAnchor="middle" fontSize="9" fill="#64748b">#{i}</text>
        </g>
      })}
    </svg>
    <p className="cus-count">Univalue subtrees counted: <strong>{step.count}</strong></p>
    <p className="cus-legend">Blue outline: node being checked. Green: univalue. Red: not univalue. Grey: not yet checked. Dashed: empty slot.</p>
    <style>{`
      .cus-scene{display:flex;flex-direction:column;gap:8px}
      .cus-scene svg{width:100%;max-width:520px;height:auto}
      .cus-count{margin:0;font-size:13px}
      .cus-legend{margin:0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
