// Guided-story scenes for Problem 193. Every picture is drawn from the trace frames of the same run.
// The file is read top to bottom, so each line gets a verdict; a printed line is copied to the output.

const SCENE_TEXT = {
  init: 'The loop starts at the first line. It repeats one step, checking the current line, until no lines are left.',
  check: 'The test looks at the whole line. The line is kept only when it is exactly one of the two accepted shapes, not a number found inside a longer line.',
  print: 'The test was true, so the line is printed. Printed lines keep the order they had in the file.',
  done: 'Every line has been checked. The printed lines, in file order, are the answer.',
}

const SHAPES = 'Accepted shapes: (xxx) xxx-xxxx and xxx-xxx-xxxx'

// Each scene replays the frames for its phase. Check frames are the ones that show a verdict.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (frames.length === 0) return [{ title: scene.title, narration: text }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

export default function ValidPhoneNumbersLearningScene({ run, step, scene }) {
  const lines = run?.input ? String(run.input).split('\n') : []
  const frame = step ?? {}
  const verdicts = frame.verdicts ?? []
  const printed = frame.printed ?? []
  const text = SCENE_TEXT[scene?.id] ?? SCENE_TEXT[frame.phase] ?? ''

  return <div className="vpn-learn">
    <p>{text}</p>
    <p className="vpn-learn__shapes">{SHAPES}</p>
    <section aria-label="File lines">
      {lines.length === 0 ? <p><em>The file is empty, so the loop has nothing to visit.</em></p> : (
        <ol className="vpn-learn__lines">
          {lines.map((line, index) => {
            const done = index < verdicts.length
            const current = frame.index === index
            const ok = done ? verdicts[index].ok : (current ? frame.currentOk : null)
            const state = ok === null ? 'todo' : ok ? 'ok' : 'no'
            const tag = ok === null ? (current ? 'checking' : 'not read') : ok ? 'matches' : 'skipped'
            return <li key={index} className={`vpn-learn__line vpn-learn__line--${state}${current ? ' vpn-learn__line--current' : ''}`}>
              <code>{line === '' ? '(blank line)' : line}</code>
              <span>{tag}</span>
            </li>
          })}
        </ol>
      )}
    </section>
    <section aria-label="Printed output">
      <h4>Printed output ({printed.length})</h4>
      {printed.length === 0 ? <em>nothing printed yet</em> : printed.map((line, index) => <code key={`${index}-${line}`} className="vpn-learn__printed">{line}</code>)}
    </section>
    <style>{`
      .vpn-learn{display:flex;flex-direction:column;gap:10px}
      .vpn-learn__shapes{font-size:12px;color:var(--text-muted);margin:0}
      .vpn-learn__lines{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
      .vpn-learn__line{display:flex;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .vpn-learn__line--ok{border-color:#22c55e;background:#f0fdf4;color:#0f172a}
      .vpn-learn__line--no{opacity:.6}
      .vpn-learn__line--current{outline:2px solid #f59e0b}
      .vpn-learn__printed{display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #22c55e;border-radius:4px;background:#dcfce7;color:#166534}
    `}</style>
  </div>
}
