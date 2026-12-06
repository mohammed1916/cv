// Guided-story scenes for Subarray Product Less Than K. Every picture is a frame produced by buildTrace,
// so the window [l, r], the running product and the count shown here match the solver exactly.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json lists generic phases (start/inspect/update/done) that do not match the
// trace phases (start/grow/shrink/count/done), so the scene ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are counting' },
  { id: 'intuition-window', title: 'Why one window and one count per right end is enough' },
  { id: 'build-start', title: 'Start with an empty window' },
  { id: 'grow-right', title: 'Extend the window on the right' },
  { id: 'shrink-left', title: 'Shrink from the left while the product is too big' },
  { id: 'count-ends', title: 'Count every slice that ends at r' },
  { id: 'done', title: 'Return the total' },
  { id: 'edge-small-limit', title: 'A limit of 1 or less allows nothing' },
  { id: 'edge-equal-limit', title: 'A single value equal to the limit empties the window' },
  { id: 'edge-all-ones', title: 'A run of ones never shrinks the window' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We have a list of positive whole numbers and a limit. We want to know how many unbroken stretches of the list multiply out to something strictly smaller than the limit. Stretches at different positions count separately, even if they hold the same numbers.',
  'intuition-window': 'Reason first: every number is at least 1, so making a stretch longer can never make its product smaller, and making it shorter can never make it larger. That means for each right end r there is a leftmost start l where the product first drops below the limit, and every start from l to r also works. Those are r - l + 1 stretches at once. As r moves right, that leftmost start can only move right too, so a single window that grows on the right and shrinks on the left visits each index at most twice.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-small-limit': { input: { nums: [4, 7, 2], k: 1 }, answer: 0 },
  'edge-equal-limit': { input: { nums: [6], k: 6 }, answer: 0 },
  'edge-all-ones': { input: { nums: [1, 1, 1], k: 2 }, answer: 6 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const windowText = frame => (frame.r < frame.l ? 'empty' : `[${frame.l}, ${frame.r}]`)

// Narration joins the frame's own reason (frame.why) with the window state the frame records.
function narrate(frame) {
  switch (frame.phase) {
    case 'start': return frame.why
    case 'grow': return `${frame.message} ${frame.why}`
    case 'shrink': return `${frame.message} After dividing, the product is ${frame.product}. ${frame.why}`
    case 'count': {
      const added = frame.r - frame.l + 1
      if (added === 0) return `The shrink loop emptied the window: the value at index ${frame.r} alone already reaches the limit, so no stretch ending there is counted. The total stays ${frame.count}.`
      return `${frame.why} Running total: ${frame.count}.`
    }
    case 'done': return frame.why
    default: return frame.message ?? ''
  }
}

function beatsFor(frames, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame, ...extra }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), title)
  switch (id) {
    case 'build-start': return pick(f => f.phase === 'start')
    case 'grow-right': return pick(f => f.phase === 'grow')
    case 'shrink-left': return pick(f => f.phase === 'shrink')
    case 'count-ends': return pick(f => f.phase === 'count')
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, title)
  }
}

// Role of each index: the left and right edges, inside the window, or the value just dropped.
function roleAt(frame, i) {
  if (frame.phase === 'shrink' && i === frame.l) return 'dropped'
  if (frame.r < frame.l) return ''
  if (i === frame.l && i === frame.r) return 'l = r'
  if (i === frame.l) return 'l'
  if (i === frame.r) return 'r'
  if (i > frame.l && i < frame.r) return 'window'
  return ''
}

function LimitCheck({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const source = beat.run ?? run
  const nums = source?.input?.nums ?? []
  const k = source?.input?.k
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    {nums.length > 0 && <IndexedSequence label="nums (window from l to r)" length={nums.length} active={frame.r}
      valueAt={i => nums[i]} roleAt={i => roleAt(frame, i)} />}
    <LimitCheck compare={frame.compare} />
    <p>Window <output>{windowText(frame)}</output> · product <output>{frame.product}</output> · limit <output>{k}</output> · count <output>{frame.count}</output></p>
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
      {beat.frame && <BeatPicture beat={beat} run={run} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} run={run} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
