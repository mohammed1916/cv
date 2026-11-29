// Unique scene for Problem 389: both strings with the active character, the XOR accumulator in
// decimal and binary, and the letters whose running count is odd (only the extra letter survives).
// It reads only the frame it is given, so seeking backward needs no history.
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'

export default function XorDifferenceScene({ run, step }) {
  const { s, t } = run.input
  const odd = new Set(step.odd)
  const bits = step.result.toString(2).padStart(8, '0')
  return <div className="xd-scene">
    <section aria-label="Strings">
      <h4>s and t</h4>
      <div className="xd-row" aria-label="String s">
        <span className="xd-label">s</span>
        {[...s].map((ch, index) => <b key={`s${index}`} className={`xd-char${step.sIndex === index ? ' xd-char--s' : ''}`}>{ch}</b>)}
        {s.length === 0 && <span className="xd-empty">empty</span>}
      </div>
      <div className="xd-row" aria-label="String t">
        <span className="xd-label">t</span>
        {[...t].map((ch, index) => <b key={`t${index}`} className={`xd-char${step.tIndex === index ? ' xd-char--t' : ''}`}>{ch}</b>)}
      </div>
    </section>
    <section aria-label="Accumulator">
      <h4>Accumulator (XOR so far)</h4>
      <div className="xd-acc">
        <span>decimal <b>{step.result}</b></span>
        <span>binary <code>{bits}</code></span>
        {step.letter && <span>current '{step.letter}' = {step.code}</span>}
      </div>
    </section>
    <section aria-label="Letters with an odd count so far">
      <h4>Letters with an odd count so far ({step.odd.length})</h4>
      <div className="xd-alpha">
        {[...ALPHABET].map(letter => (
          <span key={letter} className={`xd-letter${odd.has(letter) ? ' xd-letter--odd' : ''}`}>{letter}</span>
        ))}
      </div>
      <p className="xd-note">Letters appearing an even number of times cancel. The highlighted letters are the ones still contributing to the XOR.</p>
    </section>
    <style>{`
      .xd-scene{display:flex;flex-direction:column;gap:12px}
      .xd-scene h4{margin:0 0 6px;font-size:12px}
      .xd-row{display:flex;gap:4px;align-items:center;flex-wrap:wrap;margin-bottom:6px}
      .xd-label{font-size:12px;font-weight:700;width:16px;color:var(--text-muted)}
      .xd-char{padding:6px 9px;border-radius:4px;border:1px solid var(--border);background:var(--surface2);font-size:13px}
      .xd-char--s{background:#dbeafe;border:2px solid #0284c7;color:#0f172a;}
      .xd-char--t{background:#dcfce7;border:2px solid #10b981;color:#0f172a;}
      .xd-empty{font-size:12px;color:var(--text-muted)}
      .xd-acc{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;padding:8px;border-radius:4px;background:var(--surface)}
      .xd-acc b{font-size:14px}
      .xd-alpha{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:3px}
      .xd-letter{text-align:center;font-size:12px;padding:3px 0;border-radius:3px;background:var(--surface2);color:var(--text-muted)}
      .xd-letter--odd{background:#fbbf24;color:#111827;font-weight:700}
      .xd-note{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
