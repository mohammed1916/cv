// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Scene list for the guided story. Each frame-based scene shows one kind of frame from the run.
export const CANDY_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-neighbours', title: 'Neighbour rule' },
  { id: 'init-ones', title: 'Start with one each' },
  { id: 'ltr-scan', title: 'Left pass: visit a child' },
  { id: 'ltr-compare', title: 'Left pass: compare' },
  { id: 'ltr-update', title: 'Left pass: raise candies' },
  { id: 'rtl-scan', title: 'Right pass: visit a child' },
  { id: 'rtl-compare', title: 'Right pass: compare' },
  { id: 'rtl-update', title: 'Right pass: keep the larger' },
  { id: 'sum-result', title: 'Add up the candies' },
  { id: 'edge-equal', title: 'Equal neighbours' },
  { id: 'edge-valley', title: 'A valley in the ratings' },
]

// Frame filters: which frames of the run each frame-based scene displays.
const FRAME_FILTERS = {
  'init-ones': frame => frame.activeLine === 3,
  'ltr-scan': frame => frame.pass === 'left-to-right' && frame.phase === 'loop',
  'ltr-compare': frame => frame.pass === 'left-to-right' && frame.phase === 'compare',
  'ltr-update': frame => frame.pass === 'left-to-right' && frame.phase === 'update',
  'rtl-scan': frame => frame.pass === 'right-to-left' && frame.phase === 'loop',
  'rtl-compare': frame => frame.pass === 'right-to-left' && frame.phase === 'compare',
  'rtl-update': frame => frame.pass === 'right-to-left' && frame.phase === 'update',
  'sum-result': frame => frame.phase === 'done',
}

// Authored narration. Every scene is written for this page; no statement text is reused.
const SCENE_TEXT = {
  'input-output': 'Each child has a rating. The output is the fewest candies that can be handed out so that every child gets at least one, and a child rated higher than a neighbour gets more candy than that neighbour.',
  'req-neighbours': 'Only direct neighbours are compared. In this small line, the middle child is rated higher than both sides, so it must hold more candy than each of them.',
  'init-ones': 'Every child starts with one candy. This is the floor for everybody, so the two passes below only ever raise counts.',
  'ltr-scan': 'The left pass visits children from index 1 to the end. Each child is checked against the child on its left, and the candy counts shown are the ones before this visit.',
  'ltr-compare': 'The rating of the visited child is compared with its left neighbour. Only a strictly higher rating requires extra candy in this pass.',
  'ltr-update': 'When the visited child is rated higher, it takes one more candy than its left neighbour. Every other count stays as it was.',
  'rtl-scan': 'The right pass walks back from the second-to-last child to the first. Each child is checked against the child on its right, so runs that fall to the left are covered too.',
  'rtl-compare': 'The rating of the visited child is compared with its right neighbour. If it is strictly higher, its count must stay above that neighbour.',
  'rtl-update': 'When the visited child is rated higher than its right neighbour, it keeps the larger of its current count and one more than that neighbour. A count from the left pass is never lowered.',
  'sum-result': 'Both passes are finished, so every neighbour requirement holds. The answer is the sum of all the counts.',
  'edge-equal': 'Equal ratings do not force extra candy, so the neighbours with equal ratings stay at the same count. Only the strictly higher side changes.',
  'edge-valley': 'In a valley, the lowest child sits between two higher ones. The left pass raises the right side, and the right pass raises the left side, so both are covered.',
}

// A small authored input for each edge scene. Each one is checked by the same trace as the main run.
const EDGE_INPUTS = {
  'edge-equal': [4, 4, 4, 1],
  'edge-valley': [5, 2, 6],
}

const SAMPLE_INPUTS = {
  'req-neighbours': [2, 5, 3],
}

const BAR_STYLE = {
  idle: { background: 'var(--surface)', border: '1px solid var(--border)' },
  current: { background: 'var(--primary)', border: '1px solid var(--primary)' },
  neighbour: { background: 'var(--accent, #f59e0b)', border: '1px solid var(--accent, #f59e0b)' },
}

const sampleRun = ratings => buildTrace({ ratings })

const pickScene = (sceneId) => {
  return CANDY_SCENES.find(item => item.id === sceneId)
}

// Draws one bar per child. The bar height is the candy count, and the rating is printed under it.
function Bars({ ratings, candies, current = -1, neighbour = -1 }) {
  const max = Math.max(1, ...candies)
  return <div aria-label="Children, candies and ratings" style={{ display: 'flex', gap: 6, alignItems: 'flex-end', margin: '8px 0', minHeight: 150 }}>
    {candies.map((count, k) => {
      const state = k === current ? 'current' : k === neighbour ? 'neighbour' : 'idle'
      return <figure key={k} style={{ margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 44 }}>
        <small style={{ fontFamily: 'monospace' }}>{count}</small>
        <span aria-hidden="true" style={{ width: 26, height: Math.round(16 + 100 * count / max), borderRadius: 4, ...BAR_STYLE[state] }} />
        <small style={{ fontFamily: 'monospace' }}>r{ratings[k]}</small>
        <small>#{k}</small>
      </figure>
    })}
  </div>
}

// One frame of the run: the picture, the comparison (when there is one), and the frame's own message.
function FrameView({ run, frame }) {
  const hasPair = frame.i >= 0 && frame.compareIndex >= 0
  return <li>
    <p>{frame.message}</p>
    <Bars ratings={run.ratings} candies={frame.candies} current={frame.i} neighbour={hasPair ? frame.compareIndex : -1} />
    {frame.compare && <p><output>{frame.compare.verdict}</output></p>}
  </li>
}

// Shows the input ratings, the result, and the final candy counts from the same run.
function Outcome({ run }) {
  return <>
    <Bars ratings={run.ratings} candies={run.candies} />
    <p>Result for the current input: <output>{run.result}</output> candies.</p>
  </>
}

// Shows the state after a whole sample run, for scenes that use a fixed input.
function SampleEnd({ ratings }) {
  const sample = sampleRun(ratings)
  return <>
    <Bars ratings={sample.ratings} candies={sample.candies} />
    <p>Sample ratings [{ratings.join(', ')}] need <output>{sample.result}</output> candies in total.</p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (FRAME_FILTERS[id]) {
    const frames = run.frames.filter(FRAME_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      <p>{text}</p>
      <ol>{frames.map((frame, index) => <FrameView key={index} run={run} frame={frame} />)}</ol>
    </>
  }

  if (id === 'input-output') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-neighbours') return <>
    <p>{text}</p>
    <SampleEnd ratings={SAMPLE_INPUTS[id]} />
  </>

  if (id in EDGE_INPUTS) {
    const sample = sampleRun(EDGE_INPUTS[id])
    return <>
      <p>{text}</p>
      <p><strong>{pickScene(id)?.title}</strong></p>
      <Bars ratings={sample.ratings} candies={sample.candies} />
      <p>Sample ratings [{EDGE_INPUTS[id].join(', ')}] need <output>{sample.result}</output> candies.</p>
    </>
  }

  return <p>{text}</p>
}
