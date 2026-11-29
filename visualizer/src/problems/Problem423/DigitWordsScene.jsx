import { WORDS } from './algorithm'

// Unique scene for Problem 423: the letter totals, the digit counts as they are resolved, and the
// output being built. The letter used to resolve each digit is shown next to it. Reads only the
// step it is given.
const KEY_LETTER = ['z', 'o', 'w', 'h', 'u', 'f', 'x', 's', 'g', 'i']
// Order in which the trace resolves digits: unique letters first, then shared letters.
const ORDER = [0, 2, 4, 6, 8, 1, 3, 5, 7, 9]

export default function DigitWordsScene({ run, step }) {
  const total = run.input.length
  const letterTotals = Object.keys(step.letters).sort()
  const position = step.digit === null || step.digit === undefined ? -1 : ORDER.indexOf(step.digit)
  // Before the unique phase no count is known. After 'done' every count is known.
  const resolvedCount = step.phase === 'init' || step.phase === 'count_letters' ? 0
    : step.phase === 'done' || step.phase === 'build' ? 10
    : step.phase === 'unique' || step.phase === 'subtract' ? position + 1 : 0
  const known = new Set(ORDER.slice(0, resolvedCount))

  return <div className="dw-scene">
    <section aria-label="Letter totals">
      <h4>Letter totals ({total} letters)</h4>
      <div className="dw-letters">
        {letterTotals.map(letter => <span key={letter} className={`dw-letter${KEY_LETTER.includes(letter) ? ' dw-letter--key' : ''}`}>
          {letter}<b>{step.letters[letter]}</b>
        </span>)}
      </div>
      <p className="dw-muted">Highlighted letters identify a digit: z zero, w two, u four, x six, g eight, then o one, h three, f five, s seven, i nine.</p>
    </section>
    <section aria-label="Digit counts">
      <h4>Digit counts</h4>
      <div className="dw-digits">
        {WORDS.map((word, digit) => {
          const active = step.digit === digit
          const isKnown = known.has(digit)
          return <div key={digit} className={`dw-digit${active ? ' dw-digit--active' : ''}`}>
            <strong>{digit}</strong>
            <span>{word}</span>
            <b>{isKnown ? step.counts[digit] : '?'}</b>
            <small>{isKnown ? `key letter ${KEY_LETTER[digit]}` : 'not yet'}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Output">
      <h4>Output</h4>
      <p className="dw-output">{step.output === '' ? (step.phase === 'build' || step.phase === 'done' ? '(empty)' : '—') : step.output}</p>
    </section>
    <style>{`
      .dw-scene{display:flex;flex-direction:column;gap:12px}
      .dw-scene h4{margin:0 0 6px;font-size:12px}
      .dw-scene p{margin:4px 0;font-size:12px}
      .dw-muted{color:var(--text-muted);font-size:11px}
      .dw-letters{display:flex;flex-wrap:wrap;gap:4px}
      .dw-letter{padding:2px 6px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px}
      .dw-letter b{margin-left:4px;color:var(--text-muted)}
      .dw-letter--key{border-color:#7c3aed;background:#f3e8ff;color:#0f172a;}
      .dw-digits{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
      .dw-digit{display:flex;flex-direction:column;align-items:center;padding:6px;border:1px solid var(--border);border-radius:6px;font-size:11px}
      .dw-digit strong{font-size:15px}
      .dw-digit b{font-size:14px;color:#6d28d9}
      .dw-digit small{color:var(--text-muted);font-size:9px}
      .dw-digit--active{background:#ede9fe;border-color:#7c3aed;color:#0f172a;}
      .dw-output{font-family:monospace;font-weight:700;word-break:break-all}
    `}</style>
  </div>
}
