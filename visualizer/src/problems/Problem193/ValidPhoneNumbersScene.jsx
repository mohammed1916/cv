// Unique scene for Problem 193: the file as lines, a pointer at the line being checked,
// a per-line verdict, and the printed output. It reads only the frame it is given.
export default function ValidPhoneNumbersScene({ run, step }) {
  const lines = run.input === '' ? [] : run.input.split('\n')
  return <div className="vpn-scene">
    <section aria-label="File lines">
      <h4>File lines</h4>
      {lines.length === 0 ? <span className="vpn-empty">The file is empty.</span> : (
        <ol className="vpn-lines">
          {lines.map((text, index) => {
            const verdict = step.verdicts[index]
            const current = step.index === index
            const state = verdict ? (verdict.ok ? 'ok' : 'no') : 'todo'
            return <li key={index} className={`vpn-line vpn-line--${state}${current ? ' vpn-line--current' : ''}`}>
              <code>{text === '' ? '(blank line)' : text}</code>
              <span className="vpn-tag">{verdict ? (verdict.ok ? 'matches' : 'skipped') : (current ? 'checking' : 'not read')}</span>
            </li>
          })}
        </ol>
      )}
      <p className="vpn-shapes">Accepted shapes: <code>(xxx) xxx-xxxx</code> and <code>xxx-xxx-xxxx</code></p>
    </section>
    <section aria-label="Printed output">
      <h4>Printed output ({step.printed.length})</h4>
      <div className="vpn-output">
        {step.printed.length === 0 ? <span className="vpn-empty">nothing printed yet</span>
          : step.printed.map((text, index) => <code key={`${index}-${text}`} className="vpn-printed">{text}</code>)}
      </div>
    </section>
    <style>{`
      .vpn-scene{display:flex;flex-direction:column;gap:12px}
      .vpn-scene h4{margin:0 0 6px;font-size:12px}
      .vpn-lines{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
      .vpn-line{display:flex;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .vpn-line--ok{border-color:#22c55e;background:#f0fdf4;color:#0f172a;}
      .vpn-line--no{opacity:.6}
      .vpn-line--current{outline:2px solid #f59e0b}
      .vpn-tag{font-size:11px;color:var(--text-muted)}
      .vpn-shapes{font-size:12px;color:var(--text-muted);margin:8px 0 0}
      .vpn-output{display:flex;flex-direction:column;gap:4px;min-height:28px;padding:6px;border-radius:4px;background:var(--surface)}
      .vpn-printed{padding:4px 8px;border:1px solid #22c55e;border-radius:4px;background:#dcfce7;color:#166534}
      .vpn-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
