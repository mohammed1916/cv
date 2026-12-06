// Scenes for the guided story of Problem 360. Every picture is drawn from the frames of the same run the walkthrough uses.
// Each scene id is a trace phase id (init, transform, merge, done). Each frame becomes one beat, narrated from its own values.

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  empty: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  filled: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700 },
}

// One row of cells. Each cell has a state (its colour) and an optional caption under it.
function CellRow({ label, cells }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{ ...CELL.base, ...CELL[cell.state] }}>
      <span>{cell.value}</span>
      {cell.caption && <small style={{ fontSize: '0.7em' }}>{cell.caption}</small>}
    </span>)}
  </div>
}

// The sorted input with the two pointers marked, and the transformed value under each input value.
function InputWithPointers({ nums, transformed, left, right, showValues }) {
  const active = left <= right
  return <CellRow label="Sorted input" cells={nums.map((x, i) => {
    const isLeft = active && i === left
    const isRight = active && i === right
    let caption = ''
    if (isLeft && isRight) caption = 'both'
    else if (isLeft) caption = 'left'
    else if (isRight) caption = 'right'
    if (showValues) caption = caption ? `${caption}: ${transformed[i]}` : String(transformed[i])
    return { value: x, state: isLeft || isRight ? 'hot' : 'plain', caption }
  })} />
}

// The output array. Filled slots are shown with their value, the slot being filled next is marked, and empty slots are dimmed.
function OutputRow({ result, pos, phase }) {
  return <CellRow label="Output" cells={result.map((value, i) => {
    if (value === null) {
      return { value: '·', state: i === pos && phase !== 'done' ? 'hot' : 'empty', caption: i === pos && phase !== 'done' ? 'next' : '' }
    }
    return { value, state: 'filled', caption: '' }
  })} />
}

// The direction rule: a >= 0 fills from the back, a < 0 fills from the front.
function Direction({ a, pos }) {
  const fromBack = a >= 0
  return <p>
    With a = {a}, the parabola {fromBack ? 'opens upward, so the largest values sit at the ends and the output fills from the back' : 'opens downward, so the smallest values sit at the ends and the output fills from the front'}.
    The next free slot is slot {pos}.
  </p>
}

// Start: show the sorted input, both pointers at the ends, and the empty output.
function StartScene({ run, frame }) {
  const n = run.input.nums.length
  return <>
    <InputWithPointers nums={run.input.nums} transformed={frame.transformed} left={0} right={n - 1} showValues={false} />
    <OutputRow result={frame.result} pos={frame.pos} phase={frame.phase} />
    <Direction a={frame.a} pos={frame.pos} />
  </>
}

// Transform: the two end values are passed through f(x) and shown with their transformed values.
function TransformScene({ run, frame }) {
  const { nums } = run.input
  return <>
    <InputWithPointers nums={nums} transformed={frame.transformed} left={frame.left} right={frame.right} showValues />
    <p>
      Left end f({nums[frame.left]}) = <output>{frame.lv}</output>, right end f({nums[frame.right]}) = <output>{frame.rv}</output>.
    </p>
    <OutputRow result={frame.result} pos={frame.pos} phase={frame.phase} />
  </>
}

// Merge: the comparison of the two transformed ends decides which pointer moves and which value fills the slot.
function MergeScene({ run, frame }) {
  const { nums } = run.input
  const compare = frame.compare
  const winner = frame.picked
  return <>
    <InputWithPointers nums={nums} transformed={frame.transformed} left={frame.left} right={frame.right} showValues />
    <CellRow label="Comparison" cells={[
      { value: compare ? compare.left.value : frame.lv, state: winner === 'left' ? 'hot' : 'plain', caption: 'left end' },
      { value: compare ? compare.op : '?', state: 'plain', caption: 'compare' },
      { value: compare ? compare.right.value : frame.rv, state: winner === 'right' ? 'hot' : 'plain', caption: 'right end' },
    ]} />
    <p>{compare ? compare.verdict : frame.message}</p>
    <OutputRow result={frame.result} pos={frame.pos} phase="merge" />
  </>
}

// Done: every slot is filled and the output is the sorted list of transformed values.
function DoneScene({ run, frame }) {
  return <>
    <InputWithPointers nums={run.input.nums} transformed={frame.transformed} left={0} right={-1} showValues />
    <OutputRow result={frame.result} pos={-1} phase="done" />
    <p>The output is sorted: [{frame.result.join(', ')}].</p>
  </>
}

// Each beat is one frame of the phase. The narration comes from the frame's own explanation.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return []
  return frames.map(frame => ({ title: scene.title, narration: frame.why ?? frame.message, frame }))
}

function PhaseFrame({ scene, run, frame }) {
  if (scene.id === 'init') return <StartScene run={run} frame={frame} />
  if (scene.id === 'transform') return <TransformScene run={run} frame={frame} />
  if (scene.id === 'merge') return <MergeScene run={run} frame={frame} />
  if (scene.id === 'done') return <DoneScene run={run} frame={frame} />
  return <p>{frame.message}</p>
}

// Shows every frame of this phase in run order, so each merge step of the run appears in its scene.
export default function LearningScenes({ scene, run }) {
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
    {frames.map((frame, index) => <li key={index}>
      <PhaseFrame scene={scene} run={run} frame={frame} />
    </li>)}
  </ol>
}
