import { KEYBOARD_ROWS } from './algorithm'

const ROW_COLORS = ['#067db1', '#7e56f8', '#a36907']

// Unique scene for Problem 500: the three keyboard rows, the letter being tested, and each word's verdict.
// It reads only the step it is given, so seeking backward needs no history.
export default function KeyboardRowScene({ run, step }) {
  const words = run.input
  const rowLetters = KEYBOARD_ROWS.map(row => [...row])
  return <div className="kr-scene">
    <section aria-label="Keyboard rows">
      <h4>Keyboard rows</h4>
      {rowLetters.map((letters, rowIndex) => {
        const testing = step.rowIndex === rowIndex
        return <div key={rowIndex} className={`kr-row${testing ? ' kr-row--testing' : ''}`} style={{ '--row': ROW_COLORS[rowIndex] }}>
          <span className="kr-row-name">Row {rowIndex + 1}</span>
          {letters.map(letter => <b key={letter} className="kr-key">{letter}</b>)}
        </div>
      })}
    </section>
    <section aria-label="Current word">
      <h4>Current word</h4>
      {step.word === null ? <span className="kr-empty">no word yet</span> : (
        <div className="kr-word" role="status">
          {[...step.word].map((letter, index) => {
            const checked = step.phase === 'check_letter' && step.letterIndex === index
            const state = checked ? (step.letterOk ? 'kr-letter--ok' : 'kr-letter--miss') : ''
            return <span key={index} className={`kr-letter ${state}`}>{letter}</span>
          })}
          <span className="kr-lower">lowercase: {step.lower}</span>
        </div>
      )}
      {step.phase === 'check_letter' && <p className="kr-note">Testing row {step.rowIndex + 1}, letter {step.letterIndex + 1}: {step.letterOk ? 'on this row' : 'not on this row'}.</p>}
    </section>
    <section aria-label="Word verdicts">
      <h4>Words ({step.result.length} kept so far)</h4>
      <div className="kr-words">
        {words.length === 0 ? <span className="kr-empty">the list is empty</span> : words.map((word, index) => {
          const verdict = step.verdicts[index]
          const current = step.wordIndex === index
          return <span key={index} className={`kr-word-chip kr-word-chip--${verdict}${current ? ' kr-word-chip--current' : ''}`}>
            {word}: {verdict}
          </span>
        })}
      </div>
    </section>
    <style>{`
      .kr-scene{display:flex;flex-direction:column;gap:12px}
      .kr-scene h4{margin:0 0 6px;font-size:12px}
      .kr-row{display:flex;gap:4px;align-items:center;padding:6px;border:2px solid var(--border);border-radius:6px;margin-bottom:6px;font-size:12px}
      .kr-row--testing{border-color:var(--row);background:var(--surface)}
      .kr-row-name{width:56px;font-weight:700;color:var(--row)}
      .kr-key{padding:3px 6px;border-radius:4px;background:#f3f4f6;color:#111827;font-family:monospace}
      .kr-word{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
      .kr-letter{padding:6px 10px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-weight:700}
      .kr-letter--ok{background:#dcfce7;border-color:#22c55e;color:#166534}
      .kr-letter--miss{background:#fee2e2;border-color:#dc2626;color:#991b1b}
      .kr-lower{margin-left:8px;font-size:12px;color:var(--text-muted)}
      .kr-note{margin:6px 0 0;font-size:12px}
      .kr-words{display:flex;flex-wrap:wrap;gap:6px}
      .kr-word-chip{padding:4px 8px;border-radius:4px;border:1px solid var(--border);font-size:12px;font-family:monospace}
      .kr-word-chip--accepted{background:#dcfce7;border-color:#22c55e;color:#166534}
      .kr-word-chip--rejected{background:#f3f4f6;color:#6b7280;text-decoration:line-through}
      .kr-word-chip--pending{color:var(--text-muted)}
      .kr-word-chip--current{outline:2px solid #2563eb;outline-offset:1px}
      .kr-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
