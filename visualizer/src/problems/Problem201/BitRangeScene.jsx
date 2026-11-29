// Unique scene for Problem 201: the two ends of the range as aligned bit strings.
// Columns where the ends differ are the bits that get dropped; the shared prefix survives.
export default function BitRangeScene({ run, step }) {
  const width = step.width
  const leftBits = step.left.toString(2).padStart(width, '0')
  const rightBits = step.right.toString(2).padStart(width, '0')
  const cells = [...leftBits].map((bit, index) => ({ leftBit: bit, rightBit: rightBits[index], differs: differsAt(leftBits, rightBits, index) }))
  const equal = step.left === step.right
  return <div className="bit-scene">
    <section aria-label="Bits of the range ends">
      <h4>Bits of left and right (aligned, lowest bit on the right)</h4>
      <div className="bit-rows">
        <div className="bit-row"><span>left</span><div>{cells.map((cell, i) => <b key={i} className={`bit-cell${cell.differs ? ' bit-cell--differs' : ' bit-cell--shared'}`}>{cell.leftBit}</b>)}</div></div>
        <div className="bit-row"><span>right</span><div>{cells.map((cell, i) => <b key={i} className={`bit-cell${cell.differs ? ' bit-cell--differs' : ' bit-cell--shared'}`}>{cell.rightBit}</b>)}</div></div>
      </div>
      <p className="bit-legend">Green: bit shared by both ends (kept in the answer prefix). Red: the ends differ here, so this bit is cleared.</p>
    </section>
    <section aria-label="Shift state">
      <h4>Shift state</h4>
      <div className="bit-metrics">
        <div><span>shift</span><strong>{step.shift}</strong></div>
        <div><span>left</span><strong>{step.left}</strong></div>
        <div><span>right</span><strong>{step.right}</strong></div>
        <div className={equal ? 'bit-metric--ok' : ''}><span>ends equal?</span><strong>{equal ? 'yes' : 'no'}</strong></div>
      </div>
      <p className="bit-text">{step.phase === 'done' ? `AND of [${run.input.join(', ')}] = ${run.result}` : `Range [${run.input.join(', ')}]`}</p>
    </section>
    <style>{`
      .bit-scene{display:flex;flex-direction:column;gap:12px}
      .bit-scene h4{margin:0 0 6px;font-size:12px}
      .bit-rows{display:flex;flex-direction:column;gap:6px;overflow-x:auto}
      .bit-row{display:flex;align-items:center;gap:8px}
      .bit-row>span{width:40px;font-size:12px;color:var(--text-muted)}
      .bit-row>div{display:flex;gap:2px}
      .bit-cell{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:24px;border-radius:3px;font-size:12px;font-weight:700}
      .bit-cell--shared{background:#dcfce7;color:#166534}
      .bit-cell--differs{background:#fee2e2;color:#991b1b}
      .bit-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .bit-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
      .bit-metrics div{padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .bit-metrics span{display:block;font-size:11px;color:var(--text-muted)}
      .bit-metric--ok{background:#dcfce7;color:#0f172a;}
      .bit-text{margin:6px 0 0;font-size:12px}
    `}</style>
  </div>
}

function differsAt(leftBits, rightBits, index) {
  return leftBits[index] !== rightBits[index]
}
