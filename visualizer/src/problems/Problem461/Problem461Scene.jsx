// Unique scene for Problem 461: aligned bit columns for x, y and their XOR, the shrinking z,
// and the running count. It reads only the frame it is given, so seeking backward needs no history.
function bitLength(value) {
  return value > 0 ? Math.floor(Math.log2(value)) + 1 : 0
}

function bitAt(value, position) {
  return Math.floor(value / 2 ** position) % 2
}

export default function Problem461Scene({ run, step }) {
  const { x, y } = run.input
  const xor = x ^ y
  const width = Math.max(4, bitLength(x), bitLength(y), bitLength(xor))
  const positions = Array.from({ length: width }, (_, column) => width - 1 - column)
  const zValue = step.z
  const rows = [
    { key: 'x', label: 'x', value: x, differs: null },
    { key: 'y', label: 'y', value: y, differs: null },
    { key: 'xor', label: 'z = x XOR y', value: xor, differs: 'xor' },
  ]

  return <div className="p461-scene">
    <section aria-label="Bit comparison">
      <h4>Bits, most significant on the left</h4>
      <div className="p461-grid" role="table">
        {rows.map(row => <div className="p461-row" role="row" key={row.key}>
          <span className="p461-label" role="rowheader">{row.label}</span>
          {positions.map(position => {
            const bit = bitAt(row.value, position)
            const differs = row.differs === 'xor' && bit === 1
            const current = step.position === position && (step.phase === 'read' || step.phase === 'count' || step.phase === 'shift')
            const className = ['p461-bit', differs ? 'p461-bit--diff' : '', current ? 'p461-bit--current' : ''].join(' ')
            return <span className={className} role="cell" key={position} aria-label={`bit ${position} of ${row.label} is ${bit}`}>{bit}</span>
          })}
          <span className="p461-value">{row.value}</span>
        </div>)}
        <div className="p461-row" role="row">
          <span className="p461-label" role="rowheader">position</span>
          {positions.map(position => <span className="p461-pos" role="cell" key={position}>{position}</span>)}
          <span className="p461-value" />
        </div>
      </div>
    </section>

    <section aria-label="Working value">
      <h4>Remaining z and count</h4>
      <div className="p461-tiles">
        <div className="p461-tile">
          <span>z now (binary)</span>
          <strong>{zValue === null || zValue === undefined ? '-' : zValue.toString(2) || '0'}</strong>
          <small>{zValue === null || zValue === undefined ? '' : `value ${zValue}`}</small>
        </div>
        <div className="p461-tile p461-tile--count">
          <span>Hamming distance so far</span>
          <strong>{step.count}</strong>
          <small>{step.lowest === null || step.lowest === undefined ? '' : `lowest bit = ${step.lowest}`}</small>
        </div>
      </div>
    </section>

    <p className="p461-note">Each shaded cell is a bit where x and y differ. Only the count of shaded cells is returned.</p>

    <style>{`
      .p461-scene{display:flex;flex-direction:column;gap:12px}
      .p461-scene h4{margin:0 0 6px;font-size:12px}
      .p461-grid{display:flex;flex-direction:column;gap:4px;overflow-x:auto}
      .p461-row{display:flex;align-items:center;gap:3px}
      .p461-label{min-width:86px;font-size:12px;font-weight:600}
      .p461-bit,.p461-pos{width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px}
      .p461-pos{border:none;color:var(--text-muted);font-size:10px}
      .p461-bit--diff{background:#fecaca;border-color:#ef4444;font-weight:700;color:#0f172a;}
      .p461-bit--current{outline:3px solid #3b82f6;outline-offset:1px}
      .p461-value{margin-left:6px;font-family:monospace;font-size:12px;color:var(--text-muted)}
      .p461-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .p461-tile{padding:10px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:4px;font-size:12px}
      .p461-tile strong{font-size:20px;font-family:monospace}
      .p461-tile small{color:var(--text-muted)}
      .p461-tile--count{background:#d1fae5;border-color:#10b981;color:#0f172a;}
      .p461-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
