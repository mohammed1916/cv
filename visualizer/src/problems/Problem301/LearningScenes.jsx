// Guided-story scenes for Problem 301. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames for one phase of the algorithm, so the picture matches the code line being read.

// One sentence per scene, followed by the frame's own explanation. Each beat stays within two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with one field s holding letters and parentheses. The output is every distinct string made by removing the fewest parentheses that leaves a valid expression.',
  'count-scan': 'The first pass reads left to right and counts the parentheses that cannot be matched.',
  'count-budget': 'After the scan, the removal budget is fixed for the whole search.',
  'search-keep': 'The search moves through the string and keeps a character when removing it is not part of this branch.',
  'search-remove': 'The search spends one unit of the matching budget on a parenthesis.',
  'search-reject': 'A branch that cannot become a valid answer stops and the search backtracks.',
  'search-record': 'A branch that spends the whole budget and ends balanced is stored once.',
  'expected-answer': 'When the search finishes, the stored strings are the answer, with duplicates removed.',
}

// Scene id -> the trace phase whose frames it shows, plus the frame filter that picks them.
const PHASE_FILTERS = {
  'count-scan': frame => frame.phase === 'count',
  'count-budget': frame => frame.phase === 'budget',
  'search-keep': frame => frame.phase === 'keep',
  'search-remove': frame => frame.phase === 'remove',
  'search-reject': frame => frame.phase === 'reject',
  'search-record': frame => frame.phase === 'record',
  'expected-answer': frame => frame.phase === 'done',
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  removed: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5, textDecoration: 'line-through' },
}

// Removed positions are the stack entries decided "remove", plus the current position when the frame removes it.
function removedSet(frame) {
  const set = new Set(frame.stack.filter(entry => entry.decision === 'remove').map(entry => entry.index))
  if (frame.phase === 'remove' && frame.index >= 0) set.add(frame.index)
  return set
}

// The input drawn letter by letter. The current position is highlighted and removed ones are struck through.
function InputTiles({ run, frame }) {
  const removed = removedSet(frame)
  return <div aria-label="Input string" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...run.input.s].map((ch, index) => {
      const state = index === frame.index ? 'current' : removed.has(index) ? 'removed' : 'kept'
      return <span key={index} style={{ ...CELL.base, ...CELL[state] }}>
        <span>{ch}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// The removal budget and, for the count pass, the two unmatched counters.
function Budget({ frame }) {
  return <div aria-label="Removal budget" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', margin: '8px 0', fontFamily: 'monospace' }}>
    <span>"(" to remove: <strong>{frame.leftRem}</strong> of {frame.initialLeftRem}</span>
    <span>")" to remove: <strong>{frame.rightRem}</strong> of {frame.initialRightRem}</span>
    {frame.phase === 'count' && <span>unmatched "(" {frame.scanLeft}, unmatched ")" {frame.scanRight}</span>}
  </div>
}

// The decisions made so far on the path to this frame, from the first to the latest.
function DecisionPath({ frame }) {
  if (!frame.stack.length) return <p><em>No decisions yet on this path.</em></p>
  return <ol aria-label="Decision path">
    {frame.stack.map((entry, depth) => <li key={`${entry.index}-${depth}`}>
      index {entry.index} <code>{entry.char}</code>: {entry.decision === 'remove' ? 'removed' : 'kept'}
    </li>)}
  </ol>
}

// The strings stored so far, with the newest one marked when this frame stores it.
function Results({ frame }) {
  if (!frame.results.length) return <p><em>No valid string recorded yet.</em></p>
  return <ul aria-label="Recorded strings">
    {frame.results.map((text, index) => <li key={text}>
      <code>{text || '(empty)'}</code>{frame.phase === 'record' && index === frame.results.length - 1 ? ' (new)' : ''}
    </li>)}
  </ul>
}

// Counts of open and closed parentheses, shown only when a frame compares them.
function Comparison({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Comparison">
    {left.label} {left.value} {op} {right.label} {right.value}. {verdict}
  </p>
}

// Draws one frame of the chosen phase: input, budget, decision path, comparison and results.
function PhaseFrame({ run, frame }) {
  return <li>
    <InputTiles run={run} frame={frame} />
    <Budget frame={frame} />
    <p>Prefix so far: <code>{frame.expr || '(empty)'}</code></p>
    <Comparison frame={frame} />
    <p>{frame.message}</p>
    <DecisionPath frame={frame} />
    <Results frame={frame} />
  </li>
}

// Narration for a scene: the scene's sentence first, then each matching frame's own explanation.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const filter = PHASE_FILTERS[scene.id]
  if (!filter) return text ? [{ title: scene.title, narration: text }] : []
  return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${text} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'input-output') {
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <InputTiles run={run} frame={{ stack: [], index: -1, phase: 'done' }} />
      <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'none'}</output></p>
    </>
  }

  const filter = PHASE_FILTERS[id]
  if (!filter) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{frames.map((frame, index) => <PhaseFrame key={index} run={run} frame={frame} />)}</ol>
  </>
}
