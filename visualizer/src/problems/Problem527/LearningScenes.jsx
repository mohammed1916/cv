// Learning scenes for Problem 527 (Word Abbreviation).
// Every beat is built from a real trace frame returned by buildTrace in algorithm.js,
// so the narration always matches the state the scene shows.

const PHASE_TITLES = {
  init: 'Start with prefix length 1',
  abbreviate: 'Abbreviate with current prefixes',
  group: 'Look for clashes',
  extend: 'Lengthen the clashing prefixes',
  done: 'All abbreviations are unique',
}

function describeWords(frame, words) {
  return words.map((word, index) => `${word} (prefix ${frame.prefix[index]})`).join(', ')
}

function narrate(frame, words) {
  const names = indices => indices.map(index => words[index]).join(', ')
  switch (frame.phase) {
    case 'init':
      return `Every word begins with a one-letter prefix kept, so the first candidate abbreviations are ${describeWords(frame, words)}.`
    case 'abbreviate':
      return `Round ${frame.round} builds each abbreviation from its current prefix. Words whose abbreviation would not be shorter stay whole: ${frame.values.join(', ')}.`
    case 'group':
      if (frame.groups.length === 0) return 'Nothing shares an abbreviation in this round, so the search can stop.'
      return `${frame.groups.map(group => `${names(group)} share ${frame.values[group[0]]}`).join('; ')}. Words that look identical cannot be told apart yet.`
    case 'extend':
      return `Only the clashing words, ${names(frame.raised)}, gain one more kept letter. Words outside a clash keep their prefix length.`
    case 'done':
      return `No clashes remain. The abbreviations are ${frame.values ? frame.values.join(', ') : ''}, in the original input order.`
    default:
      return frame.message
  }
}

// One beat per trace frame. `run` is the object returned by buildTrace (or assertWorkspaceRun).
export function getLearningSteps({ scene, run } = {}) {
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) {
    throw new Error('getLearningSteps needs a run with a non-empty frames array.')
  }
  const words = run.input
  return run.frames.map(frame => ({
    title: PHASE_TITLES[frame.phase] ?? frame.message,
    narration: narrate(frame, words),
    frame,
  }))
}

// Scene: shows the table of words, their current prefix, abbreviation and status for one frame.
export default function WordAbbreviationLearningScene({ run, step }) {
  const frame = step
  const words = run.input
  const clashIndices = new Set(frame.groups.flat())
  const raised = new Set(frame.raised)
  return <div className="wa-learn">
    <table className="wa-learn-table">
      <thead><tr><th>word</th><th>prefix</th><th>abbreviation</th><th>status</th></tr></thead>
      <tbody>
        {words.map((word, index) => {
          const value = frame.values[index] ?? word
          const status = clashIndices.has(index) ? 'clash' : raised.has(index) ? 'lengthened' : value === word ? 'kept whole' : 'unique'
          return <tr key={word} className={clashIndices.has(index) ? 'wa-learn-clash' : undefined}>
            <td>{word}</td>
            <td>{Math.min(frame.prefix[index], word.length)}</td>
            <td className="wa-learn-code">{value}</td>
            <td>{status}</td>
          </tr>
        })}
      </tbody>
    </table>
    <p role="status" className="wa-learn-message">{frame.message}</p>
    <style>{`
      .wa-learn{display:flex;flex-direction:column;gap:8px}
      .wa-learn-table{border-collapse:collapse;font-size:13px;width:100%}
      .wa-learn-table th,.wa-learn-table td{padding:6px 8px;border-bottom:1px solid var(--border);text-align:left}
      .wa-learn-code{font-family:monospace}
      .wa-learn-clash{background:#fef3c7;color:#0f172a}
      .wa-learn-message{margin:0;font-size:13px;font-weight:600}
    `}</style>
  </div>
}
