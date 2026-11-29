// Unique scene for Problem 420: the password with character-class colours and runs of three,
// the class checklist, the length band and the edit total. Reads only the step it is given.
function charClass(char) {
  if (/[a-z]/.test(char)) return 'lower'
  if (/[A-Z]/.test(char)) return 'upper'
  if (/[0-9]/.test(char)) return 'digit'
  return 'symbol'
}

export default function PasswordCheckerScene({ run, step }) {
  const password = run.input
  const n = password.length
  const band = n < 6 ? `Too short (needs ${6 - n} more)` : n <= 20 ? 'Length 6 to 20: fits' : `Too long (delete ${n - 20})`
  const classes = [['lower', 'Lowercase'], ['upper', 'Uppercase'], ['digit', 'Digit']]
  const inRun = index => step.runs.find(run => index >= run.start && index < run.start + run.length)
  const scanned = step.scanIndex

  return <div className="pc-scene">
    <section aria-label="Password">
      <h4>Password ({n} characters)</h4>
      <div className="pc-chars">
        {[...password].map((char, index) => {
          const run = inRun(index)
          const cls = ['pc-char', `pc-char--${charClass(char)}`,
            scanned === index ? 'pc-char--current' : '',
            run ? 'pc-char--run' : ''].join(' ')
          return <span key={index} className={cls} aria-label={`character ${index} ${char} ${charClass(char)}`}>{char}</span>
        })}
      </div>
    </section>
    <section aria-label="Classes">
      <h4>Classes present</h4>
      <ul className="pc-classes">
        {classes.map(([key, label]) => <li key={key} className={step.present[key] ? 'pc-ok' : 'pc-missing'}>
          {step.present[key] ? 'present' : 'missing'}: {label}
        </li>)}
      </ul>
      <p>Missing classes: <strong>{step.missing}</strong></p>
    </section>
    <section aria-label="Runs of three">
      <h4>Runs of three or more equal characters</h4>
      {step.runs.length === 0 ? <p className="pc-muted">None</p>
        : <ul className="pc-runs">{step.runs.map(run => <li key={run.start} className={step.spend && step.spend.start === run.start ? 'pc-run--spend' : ''}>
          start {run.start}, length {run.length}: {Math.floor(run.length / 3)} replacement{Math.floor(run.length / 3) === 1 ? '' : 's'}
        </li>)}</ul>}
      <p>Replacements still needed: <strong>{step.repeats}</strong></p>
    </section>
    <section aria-label="Length and edits">
      <h4>{band}</h4>
      {n > 20 && <p>Deletions left: <strong>{step.del}</strong></p>}
      <p>Edits so far: <strong>{step.edits}</strong> {step.phase === 'done' ? `of ${run.result}` : ''}</p>
    </section>
    <style>{`
      .pc-scene{display:flex;flex-direction:column;gap:12px}
      .pc-scene h4{margin:0 0 6px;font-size:12px}
      .pc-scene p,.pc-scene ul{margin:4px 0;font-size:12px}
      .pc-scene ul{padding-left:18px}
      .pc-muted{color:var(--text-muted)}
      .pc-chars{display:flex;flex-wrap:wrap;gap:3px;font-family:monospace}
      .pc-char{padding:4px 6px;border:1px solid var(--border);border-radius:4px;font-weight:700;font-size:13px}
      .pc-char--lower{color:#047857}
      .pc-char--upper{color:#0369a1}
      .pc-char--digit{color:#b45309}
      .pc-char--symbol{color:#6b7280}
      .pc-char--run{background:#fee2e2;border-color:#b91c1c;color:#0f172a;}
      .pc-char--current{background:#c7d2fe;border-color:#4338ca;color:#0f172a;}
      .pc-ok{color:#065f46}
      .pc-missing{color:#7f1d1d;font-weight:600}
      .pc-run--spend{font-weight:700;color:#4338ca}
    `}</style>
  </div>
}
