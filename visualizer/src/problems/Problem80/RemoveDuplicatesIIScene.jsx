// Unique scene for Problem 80: the array with read and write pointers and the accepted prefix.
// It reads only the frame it is given, so seeking backward needs no history.
export default function RemoveDuplicatesIIScene({ run, step }) {
  const cells = step.nums
  const prefixLength = step.write
  return <div className="rd2-scene">
    <section aria-label="Array with pointers">
      <h4>nums (read scans, write marks the next kept slot)</h4>
      <div className="rd2-row">
        {cells.map((value, index) => {
          const isRead = index === step.read
          const isWrite = index === step.write
          const inPrefix = index < prefixLength
          const classes = ['rd2-cell',
            inPrefix ? 'rd2-cell--kept' : 'rd2-cell--tail',
            index === step.keptIndex ? 'rd2-cell--just-kept' : '',
            index === step.skipIndex ? 'rd2-cell--skipped' : '',
            isRead ? 'rd2-cell--read' : ''].filter(Boolean).join(' ')
          return <div key={index} className="rd2-column">
            <span className="rd2-pointer rd2-pointer--read">{isRead ? 'read' : ''}</span>
            <span className="rd2-pointer rd2-pointer--write">{isWrite ? 'write' : ''}</span>
            <div className={classes}>{value}</div>
            <span className="rd2-index">{index}</span>
          </div>
        })}
      </div>
      {step.read >= cells.length && <p className="rd2-note">read has passed the end of the array.</p>}
    </section>
    <section aria-label="Pointer summary" className="rd2-summary">
      <span>read = <strong>{step.read < 0 ? '–' : Math.min(step.read, cells.length)}</strong></span>
      <span>write = <strong>{step.write}</strong></span>
      <span>k (answer length) = <strong>{step.phase === 'done' ? step.write : '…'}</strong></span>
    </section>
    <p className="rd2-message" role="status">{step.message}</p>
    <style>{`
      .rd2-scene{display:flex;flex-direction:column;gap:12px}
      .rd2-scene h4{margin:0 0 6px;font-size:12px}
      .rd2-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
      .rd2-column{display:flex;flex-direction:column;align-items:center;min-width:44px}
      .rd2-pointer{height:16px;font-size:11px;font-weight:700}
      .rd2-pointer--read{color:#b45309}
      .rd2-pointer--write{color:#7c3aed}
      .rd2-cell{width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px;border:1px solid var(--border);background:var(--surface2);color:var(--text-muted)}
      .rd2-cell--kept{background:#bae6fd;color:#0c4a6e}
      .rd2-cell--just-kept{background:#a7f3d0;border:2px solid #059669;color:#0f172a;}
      .rd2-cell--skipped{background:#fecaca;border:2px solid #dc2626;color:#0f172a;}
      .rd2-cell--read{border:3px solid #f59e0b}
      .rd2-index{font-size:10px;color:var(--text-muted)}
      .rd2-summary{display:flex;gap:8px;flex-wrap:wrap;font-size:12px}
      .rd2-summary span{padding:6px 10px;border-radius:6px;background:var(--surface);border:1px solid var(--border)}
      .rd2-message{margin:0;padding:8px 10px;border-radius:6px;border:1px solid #0891b2;font-size:12px}
      .rd2-note{font-size:12px;color:var(--text-muted);margin:6px 0 0}
    `}</style>
  </div>
}
