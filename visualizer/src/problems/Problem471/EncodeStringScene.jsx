// Unique scene for Problem 471: the string with the current window shaded, the best candidate
// for that window, and the memo of substrings already solved. Reads only the frame it is given.
export default function EncodeStringScene({ run, step }) {
  const chars = [...run.input]
  const from = step?.i ?? 0
  const to = step?.j ?? chars.length
  const memo = step?.memo ?? []
  return <div className="enc-scene">
    <section aria-label="Characters">
      <h4>String s, window s[{from}..{to}) shaded</h4>
      <div className="enc-chars">
        {chars.map((char, index) => <span key={index} className={`enc-char${index >= from && index < to ? ' enc-char--in' : ''}`}>
          {char}<small>{index}</small>
        </span>)}
      </div>
    </section>
    <section aria-label="Best and candidate">
      <h4>Best so far</h4>
      <div className="enc-row">
        <code className="enc-best">{step?.best ?? '-'}</code>
        <span>{step?.best ? `${step.best.length} letters` : ''}</span>
      </div>
      {step?.candidate != null && <div className="enc-row">
        <span>Candidate</span>
        <code className={step.kept ? 'enc-cand enc-cand--kept' : 'enc-cand'}>{step.candidate}</code>
        <span>{step.candidate.length} letters{step.kept ? ', kept' : ''}</span>
      </div>}
    </section>
    <section aria-label="Memo">
      <h4>Memo ({memo.length} stored)</h4>
      <div className="enc-memo">
        {memo.length === 0 ? <span className="enc-empty">empty</span>
          : memo.map(entry => <span key={`${entry.i}-${entry.j}`} className="enc-entry">s[{entry.i}..{entry.j}) = {entry.text}</span>)}
      </div>
    </section>
    <style>{`
      .enc-scene{display:flex;flex-direction:column;gap:12px}
      .enc-scene h4{margin:0 0 6px;font-size:12px}
      .enc-chars{display:flex;flex-wrap:wrap;gap:4px}
      .enc-char{display:flex;flex-direction:column;align-items:center;min-width:26px;padding:4px 6px;border:1px solid #10b981;border-radius:4px;background:#d1fae5;color:#047857;font-family:monospace;font-weight:700}
      .enc-char small{font-size:9px;font-weight:400;color:var(--text-muted)}
      .enc-char--in{border:2px solid #eab308;background:#fef08a;color:#854d0e}
      .enc-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px;margin-bottom:4px}
      .enc-best,.enc-cand{padding:4px 8px;border-radius:4px;background:var(--surface);font-family:monospace}
      .enc-cand{border:1px solid #94a3b8}
      .enc-cand--kept{border:2px solid #22c55e;background:#dcfce7;color:#0f172a;}
      .enc-memo{display:flex;flex-wrap:wrap;gap:6px}
      .enc-entry{padding:3px 6px;border:1px solid #a78bfa;border-radius:4px;font-family:monospace;font-size:12px;background:#f5f3ff;color:#0f172a;}
      .enc-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
