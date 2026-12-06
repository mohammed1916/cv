// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.
import IndexedSequence from '../../components/shared/IndexedSequence'

// Each scene id picks the trace frames it shows. The main ids match the phases in index.jsx;
// the extra ids split the middle scan into steps that improve the best triple and steps that keep it.
const SCENE_FILTERS = {
  start: frame => frame.phase === 'start',
  middle: frame => frame.phase === 'middle',
  improve: frame => frame.phase === 'middle' && frame.improved,
  keep: frame => frame.phase === 'middle' && !frame.improved,
  done: frame => frame.phase === 'done',
}

// Narration written for this walkthrough. Each frame's own explanation from the trace is added after it.
const SCENE_TEXT = {
  start: 'Every window of the chosen length gets its sum from prefix totals. Two helper tables follow: one remembers the strongest window that ends by each position, and the other remembers the strongest window that starts from each position onward.',
  middle: 'Slide the middle window one step. Its left partner is read from the left table just before it begins, and its right partner from the right table just after it ends, so the three windows can never overlap.',
  improve: 'This middle position beats every earlier triple, so its three starts become the new best answer.',
  keep: 'This total does not beat the stored best. Keeping the older triple also keeps the earlier start indices when totals tie.',
  done: 'The middle window has visited every legal start. The stored triple is the largest total, and among equal totals it has the smallest starts.',
}

export function getLearningSteps({ scene, run }) {
  if (!run || !scene) return []
  const filter = SCENE_FILTERS[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!filter || !text) return []
  return run.frames.filter(filter).map(frame => ({
    title: scene.title,
    narration: `${text} ${frame.why}`,
    frame,
  }))
}

const ROLE_NAMES = ['left window', 'middle window', 'right window']

function roleFor(frame, k, i) {
  const starts = frame.starts ?? []
  for (let w = 0; w < starts.length; w++) {
    if (i >= starts[w] && i < starts[w] + k) return i === starts[w] ? ROLE_NAMES[w] : 'in-window'
  }
  return ''
}

function SideTables({ frame, k }) {
  const { windowSums = [], left = [], right = [] } = frame
  const middle = frame.phase === 'middle'
  return <>
    <IndexedSequence label="Window sum by start" length={windowSums.length} valueAt={i => windowSums[i]}
      active={frame.starts ? frame.starts[1] : -1} />
    <IndexedSequence label="Left table: best start at or before" length={left.length} valueAt={i => left[i]}
      active={middle ? frame.j - 1 : -1} />
    <IndexedSequence label="Right table: best start at or after" length={right.length} valueAt={i => right[i]}
      active={middle ? frame.j + k : -1} />
  </>
}

function Beat({ item, run }) {
  const { frame } = item
  const { nums, k } = run.input
  return <section style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{item.title}</strong></p>
    <p>{item.narration}</p>
    <IndexedSequence label={`Values (windows of ${k})`} length={nums.length} valueAt={i => nums[i]}
      active={frame.j ?? -1} roleAt={i => roleFor(frame, k, i)} />
    <SideTables frame={frame} k={k} />
    {frame.sums && frame.starts && <output aria-label="Triple sums">
      {`Starts [${frame.starts.join(', ')}]: ${frame.sums.join(' + ')} = ${frame.total}`}
    </output>}
    {frame.compare && <output aria-label="Best comparison">
      {`${frame.compare.left.label} ${frame.compare.left.value} ${frame.compare.op} ${frame.compare.right.label} ${frame.compare.right.value}. ${frame.compare.verdict}`}
    </output>}
    {frame.phase === 'done' && <output aria-label="Result">{`Answer: [${frame.result.join(', ')}] with total ${frame.total}`}</output>}
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return <p>Run the input to see this scene.</p>
  const list = beat ? [beat] : getLearningSteps({ scene, run })
  if (!list.length) return <p>This scene does not run for the current input.</p>
  return <>{list.map((item, index) => <Beat key={index} item={item} run={run} />)}</>
}
