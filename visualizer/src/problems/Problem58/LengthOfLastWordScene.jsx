// Unique scene for Problem 58: the string as character cells, scanned from the right.
// Skipped spaces, counted letters and the pointer are each labelled in text as well as colour.
export default function LengthOfLastWordScene({ run, step }) {
  const chars = [...run.input]
  const counted = new Set(step.counted)
  const skipped = new Set(step.skipped)
  return <div className="lw-scene">
    <div className="lw-string" role="list" aria-label="Characters of the string">
      {chars.map((char, index) => {
        const isPointer = index === step.i
        const classes = ['lw-cell', char === ' ' && 'lw-cell--space', counted.has(index) && 'lw-cell--counted', skipped.has(index) && 'lw-cell--skipped', isPointer && 'lw-cell--pointer'].filter(Boolean).join(' ')
        return <div key={index} className="lw-slot" role="listitem">
          <span className={classes}>{char === ' ' ? '␣' : char}</span>
          <span className="lw-index">{index}</span>
          {isPointer && <span className="lw-tag">i</span>}
        </div>
      })}
    </div>
    <div className="lw-readout">
      <span>length = <strong>{step.length}</strong></span>
      <span className="lw-legend"><i className="lw-key lw-key--skipped" /> skipped space <i className="lw-key lw-key--counted" /> counted letter <i className="lw-key lw-key--pointer" /> pointer i</span>
    </div>
    <style>{`
      .lw-scene{display:flex;flex-direction:column;gap:12px}
      .lw-string{display:flex;flex-wrap:wrap;gap:4px;padding:16px 4px 4px}
      .lw-slot{position:relative;display:flex;flex-direction:column;align-items:center;min-width:24px}
      .lw-cell{width:24px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:14px;background:var(--surface)}
      .lw-cell--space{color:var(--text-muted);border-style:dashed}
      .lw-cell--skipped{background:#e5e7eb;color:#6b7280}
      .lw-cell--counted{background:#dcfce7;border-color:#16a34a;color:#14532d;font-weight:700}
      .lw-cell--pointer{box-shadow:0 0 0 2px #f59e0b;transform:translateY(-3px)}
      .lw-index{font-size:10px;color:var(--text-muted)}
      .lw-tag{position:absolute;top:-14px;font-size:11px;font-weight:700;color:#b45309}
      .lw-readout{display:flex;gap:16px;flex-wrap:wrap;align-items:center;font-size:13px}
      .lw-legend{display:flex;gap:6px;align-items:center;flex-wrap:wrap;color:var(--text-muted);font-size:12px}
      .lw-key{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--border)}
      .lw-key--skipped{background:#e5e7eb;color:#0f172a;}
      .lw-key--counted{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .lw-key--pointer{background:#fff;box-shadow:0 0 0 2px #f59e0b;color:#0f172a;}
    `}</style>
  </div>
}
