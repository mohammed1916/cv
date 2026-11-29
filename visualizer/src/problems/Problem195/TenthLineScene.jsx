// Unique scene for Problem 195: the file as numbered lines, the scan position, and the tenth line
// marked as the single line that is printed. It reads only the frame it is given.
export default function TenthLineScene({ run, step }) {
  const lines = run.input === '' ? [] : run.input.replace(/\n$/, '').split('\n')
  return <div className="tl-scene">
    <section aria-label="Numbered lines">
      <h4>File lines (counter = {step.count})</h4>
      {lines.length === 0 ? <span className="tl-empty">The file is empty.</span> : (
        <ol className="tl-lines">
          {lines.map((text, index) => {
            const read = index < step.count
            const target = index === 9
            const current = step.index === index
            return <li key={index} value={index + 1} className={`tl-line${read ? ' tl-line--read' : ''}${target ? ' tl-line--target' : ''}${current ? ' tl-line--current' : ''}`}>
              <code>{text === '' ? '(blank line)' : text}</code>
              {target && <span className="tl-tag">line 10</span>}
            </li>
          })}
        </ol>
      )}
      {lines.length > 0 && lines.length < 10 && <p className="tl-note">The file ends at line {lines.length}, before line 10.</p>}
    </section>
    <section aria-label="Printed output">
      <h4>Printed output</h4>
      <div className="tl-output">
        {step.found == null ? <span className="tl-empty">{step.phase === 'done' ? 'nothing (no tenth line)' : 'nothing yet'}</span>
          : <code className="tl-printed">{step.found === '' ? '(blank line)' : step.found}</code>}
      </div>
    </section>
    <style>{`
      .tl-scene{display:flex;flex-direction:column;gap:12px}
      .tl-scene h4{margin:0 0 6px;font-size:12px}
      .tl-lines{margin:0;padding-left:44px;display:flex;flex-direction:column;gap:3px}
      .tl-line{display:flex;justify-content:space-between;gap:8px;padding:4px 8px;border:1px solid var(--border);border-radius:5px;font-size:12px;opacity:.55}
      .tl-line--read{opacity:1}
      .tl-line--target{border-color:#f59e0b;background:#fef3c7;font-weight:700;color:#0f172a;}
      .tl-line--current{outline:2px solid #0ea5e9}
      .tl-tag{font-size:11px;color:#92400e}
      .tl-note{font-size:12px;color:var(--text-muted);margin:6px 0 0}
      .tl-output{min-height:28px;padding:6px;border-radius:4px;background:var(--surface)}
      .tl-printed{padding:4px 8px;border:1px solid #22c55e;border-radius:4px;background:#dcfce7;color:#166534}
      .tl-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
