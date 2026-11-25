const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))

// Unique scene for Problem 168: the remaining value, the 26-letter digit wheel, and the letters
// written so far (rightmost first). It reads only the frame it is given.
export default function ExcelSheetColumnTitleScene({ run, step }) {
  const digit = step.digit
  return <div className="ect-scene">
    <section aria-label="Remaining value">
      <h4>Remaining value</h4>
      <p className="ect-big">{step.work}</p>
      <p className="ect-note">{step.phase === 'shift' ? 'Subtracted one: A is 0 and Z is 25.' : 'Written from the right; each divide-by-26 moves one place left.'}</p>
    </section>
    <section aria-label="Digit wheel">
      <h4>Digit wheel (remainder mod 26)</h4>
      <div className="ect-wheel">
        {ALPHABET.map((letter, index) => <span key={letter}
          className={`ect-cell${digit === index ? ' ect-cell--picked' : ''}`}>{letter}</span>)}
      </div>
    </section>
    <section aria-label="Letters written so far">
      <h4>Letters written, rightmost first</h4>
      <div className="ect-letters">
        {step.letters.length === 0 ? <span className="ect-empty">none yet</span>
          : step.letters.map((letter, index) => <span key={index}
            className={`ect-letter${step.phase === 'letter' && index === step.letters.length - 1 ? ' ect-letter--new' : ''}`}>{letter}</span>)}
      </div>
      <p className="ect-note">Title so far: <strong>{step.title || '-'}</strong> of {run.result}</p>
    </section>
    <style>{`
      .ect-scene{display:flex;flex-direction:column;gap:12px}
      .ect-scene h4{margin:0 0 6px;font-size:12px}
      .ect-big{margin:0;font-size:28px;font-weight:700;font-variant-numeric:tabular-nums}
      .ect-note{margin:4px 0 0;font-size:12px;color:var(--text-muted)}
      .ect-wheel{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:3px}
      .ect-cell{padding:4px 0;text-align:center;font-size:11px;border:1px solid var(--border);border-radius:4px}
      .ect-cell--picked{background:#fbbf24;color:#111827;font-weight:700;border-color:#b45309}
      .ect-letters{display:flex;gap:4px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .ect-letter{padding:6px 10px;border:1px solid #0ea5e9;border-radius:4px;background:#dbeafe;color:#1e40af;font-weight:700}
      .ect-letter--new{border:2px solid #22c55e;background:#86efac;color:#14532d}
      .ect-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
