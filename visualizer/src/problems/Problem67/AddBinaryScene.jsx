// Unique scene for Problem 67: both strings aligned on the right, the two pointers,
// the carry and the result built from the right. It reads only the frame it is given.
// Visual limit: the aligned rows show at most the rightmost 32 columns, which is where
// the walk is working; the full result text is still shown below.
const WINDOW = 32

export default function AddBinaryScene({ run, step }) {
  const { a, b } = run.input
  const width = Math.max(a.length, b.length)
  const start = Math.max(0, width - WINDOW)
  const columns = Array.from({ length: width - start }, (_, index) => start + index)
  // The column being added is the one `processed` places from the right; carry-in sits there.
  const processed = a.length - 1 - step.i
  const carryCol = processed >= 0 ? width - 1 - processed : -1
  return <div className="ab-scene">
    <section aria-label="Aligned strings">
      <h4>Strings aligned on the right{width > WINDOW ? ` (last ${WINDOW} columns)` : ''}</h4>
      <Row label="a" text={a} width={width} columns={columns} pointer={step.i} />
      <Row label="b" text={b} width={width} columns={columns} pointer={step.j} />
      <div className="ab-row" style={{ '--cols': columns.length }}>
        <span>carry</span>
        {columns.map(col => <span key={col} className="ab-cell ab-cell--carry">{col === carryCol ? step.carry : ''}</span>)}
      </div>
    </section>
    <section aria-label="Current column" className="ab-column">
      <span>Bit a: <b>{step.bitA ?? '—'}</b></span>
      <span>Bit b: <b>{step.bitB ?? '—'}</b></span>
      <span>Carry in: <b>{step.carry}</b></span>
      <span>Sum: <b>{step.total ?? '—'}</b></span>
    </section>
    <p className="ab-message">{step.message}</p>
    <section aria-label="Result so far">
      <h4>Result so far</h4>
      <div className="ab-result">
        {step.result
          ? step.result.split('').map((bit, index) => <span key={`${index}-${bit}`} className={step.done ? 'ab-bit ab-bit--done' : 'ab-bit'}>{bit}</span>)
          : <span className="ab-empty">none yet</span>}
      </div>
    </section>
    <style>{`
      .ab-scene{display:flex;flex-direction:column;gap:12px}
      .ab-scene h4{margin:0 0 6px;font-size:12px}
      .ab-row{display:grid;grid-template-columns:44px repeat(var(--cols),minmax(18px,1fr));gap:3px;align-items:center;margin-bottom:6px}
      .ab-row>span:first-child{font:700 12px monospace;color:var(--text-muted)}
      .ab-cell{display:flex;align-items:center;justify-content:center;height:30px;border:2px solid var(--border);border-radius:6px;font:700 13px monospace;background:var(--surface)}
      .ab-cell--pad{border-style:dashed;color:var(--text-muted);background:transparent}
      .ab-cell--past{background:#d1fae5;border-color:#34d399;color:#0f172a;}
      .ab-cell--current{background:#dbeafe;border-color:#0ea5e9;color:#0c4a6e}
      .ab-cell--carry{background:transparent;border-style:dashed;border-color:#f59e0b;color:#92400e}
      .ab-column{display:flex;flex-wrap:wrap;gap:8px;font-size:12px}
      .ab-column span{padding:6px 10px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
      .ab-message{margin:0;font-size:13px}
      .ab-result{display:flex;flex-wrap:wrap;gap:4px;min-height:34px;padding:6px;border-radius:6px;background:var(--surface)}
      .ab-bit{padding:4px 8px;border-radius:4px;background:#dbeafe;color:#1e40af;font:700 14px monospace}
      .ab-bit--done{background:#86efac;color:#14532d}
      .ab-empty{font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}

// One string aligned to the right edge of a `width`-column grid. Columns before the
// string are padding; the pointer marks the bit being read; bits already consumed
// (to its right) are shaded.
function Row({ label, text, width, columns, pointer }) {
  const offset = width - text.length
  const pointerCol = pointer != null && pointer >= 0 && pointer < text.length ? pointer + offset : -1
  return <div className="ab-row" style={{ '--cols': columns.length }}>
    <span>{label}</span>
    {columns.map(col => {
      const pad = col < offset
      const current = col === pointerCol
      const consumed = pointerCol >= 0 ? col > pointerCol && !pad : pointer != null && pointer < 0 && !pad
      const cls = pad ? 'ab-cell ab-cell--pad' : current ? 'ab-cell ab-cell--current' : consumed ? 'ab-cell ab-cell--past' : 'ab-cell'
      return <span key={col} className={cls}>{pad ? '·' : text[col - offset]}</span>
    })}
  </div>
}
