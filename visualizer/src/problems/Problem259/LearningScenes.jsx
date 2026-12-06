// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are the trace phases: init, fix, test, count, move, done. Each frame of a phase becomes one beat.

const PHASE_TEXT = {
  init: 'Sort the values first. Sorting makes the sum move in a predictable direction as the pointers shift, so the rest of the search can rely on it.',
  fix: 'Fix the first index. Left starts just after it and right starts at the last index. Only indices after first are considered, so the three indices stay in increasing order.',
  test: 'Add the three values at first, left and right and compare the sum with the target using strict less-than. The comparison decides which pointer moves.',
  count: 'The sum is below the target. Because the array is sorted, every index from left + 1 up to right also gives a smaller or equal sum, so all of them count at once. Left then moves inward.',
  move: 'The sum is not below the target, so the value at right is too large for this first and left. Moving right inward is the only way to reduce the sum.',
  done: 'Every first index has been tried, so no triple is left. The count holds the number of triples whose sum is strictly below the target.',
}

const CELL = {
  base: { minWidth: 36, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  block: { background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--primary)', borderWidth: 2 },
  pointer: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// The sorted values, with F, L and R marking the three pointers. For count frames the whole block left+1..right is shaded.
function ValueRow({ label, values, frame }) {
  const block = frame.phase === 'count'
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => {
      const marks = [frame.first === index && 'F', frame.left === index && 'L', frame.right === index && 'R'].filter(Boolean).join(' ')
      const inBlock = block && index > frame.left && index <= frame.right
      const style = marks ? CELL.pointer : inBlock ? CELL.block : CELL.plain
      return <span key={index} style={{ ...CELL.base, ...style }}>
        <small style={{ minHeight: 14, fontSize: '0.7em' }}>{marks || ' '}</small>
        <span>{value}</span>
      </span>
    })}
  </div>
}

// The triple being tested, with its sum set against the target.
function TripleCheck({ frame }) {
  if (frame.sum === null || frame.sum === undefined) return null
  const below = frame.sum < frame.target
  return <p style={{ fontFamily: 'monospace' }}>
    {frame.nums[frame.first]} + {frame.nums[frame.left]} + {frame.nums[frame.right]} = <output>{frame.sum}</output>
    {' '}({below ? 'below' : 'not below'} target {frame.target})
  </p>
}

function PhaseFrames({ scene, run }) {
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <ValueRow label={`Sorted values at step ${index + 1}`} values={frame.nums} frame={frame} />
    {frame.phase === 'test' || frame.phase === 'count' || frame.phase === 'move' ? <TripleCheck frame={frame} /> : null}
    <p><small>Triples counted so far: <output>{frame.count}</output></small></p>
  </li>)}</ol>
}

function InitView({ scene, run }) {
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  return <>
    <p>{PHASE_TEXT.init}</p>
    <p><small>Input order</small></p>
    <ValueRow label="Input order" values={run.input.nums} frame={{ phase: 'init', first: null, left: null, right: null }} />
    {frames.map((frame, index) => <p key={index}>{frame.message}</p>)}
  </>
}

function DoneView({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <p>{PHASE_TEXT.done}</p>
    <p>Result for the current input: <output>{run.result}</output></p>
    {last && <p><small>{last.message}</small></p>}
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return null
  if (id === 'done') return <DoneView run={run} />
  if (id === 'init') return <InitView scene={scene} run={run} />
  if (PHASE_TEXT[id]) return <>
    <p>{PHASE_TEXT[id]}</p>
    <PhaseFrames scene={scene} run={run} />
  </>
  return null
}

// One beat per frame of the scene's phase, so narration and the drawn values come from the same frame.
export function getLearningSteps({ scene, run }) {
  if (!run || !PHASE_TEXT[scene.id]) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  return frames.map(frame => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${frame.message}`, frame }))
}
