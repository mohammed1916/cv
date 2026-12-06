// Guided-story scenes for Find Pivot Index. Every picture is a frame produced by buildTrace,
// so the highlighted index, the left/right/total sums and the comparison match the solver exactly.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json lists generic phases (start/inspect/update/done) that do not match the
// trace phases (start/check/advance/found/done), so the scene ids used here are declared and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What a pivot index is' },
  { id: 'intuition-total', title: 'Why one total is enough' },
  { id: 'build-start', title: 'Add everything once, start with an empty left side' },
  { id: 'check-sides', title: 'Compare the left sum with the right sum' },
  { id: 'advance-left', title: 'Move the value onto the left side' },
  { id: 'found', title: 'The first balanced index' },
  { id: 'done', title: 'Return the answer' },
  { id: 'edge-left-boundary', title: 'Index 0 can be the pivot' },
  { id: 'edge-several-pivots', title: 'Several pivots: the first one wins' },
  { id: 'edge-no-pivot', title: 'No index balances' },
  { id: 'edge-negative', title: 'Negative values still work' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Pick a position in the list. Everything strictly before it forms the left side, and everything strictly after it forms the right side; the value at the position itself belongs to neither. We want the smallest position where the two sides add up to the same amount, or -1 if there is none. An empty side counts as zero.',
  'intuition-total': 'Reason first: re-adding both sides at every position would cost a full pass each time. Instead, add the whole list once. If we also keep a running sum of the values already passed, the right side is simply the total minus that left sum minus the current value. Each position then needs one subtraction and one comparison, and we walk left to right so the first match is automatically the smallest position.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-left-boundary': { input: [5, 3, -3], answer: 0 },
  'edge-several-pivots': { input: [2, 0, 0, 2], answer: 1 },
  'edge-no-pivot': { input: [3, 1, 2], answer: -1 },
  'edge-negative': { input: [-3, 4, -1, 5, -4], answer: 2 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration combines the trace's own reason (frame.why) with the numbers the frame records.
function narrate(frame, run) {
  const nums = run?.input ?? []
  switch (frame.phase) {
    case 'start':
      return `Adding all ${nums.length} value(s) once gives a total of ${frame.total}. Nothing has been passed yet, so the left sum starts at 0. From here each index costs only one subtraction and one comparison.`
    case 'check':
      return `At index ${frame.index} the value is ${nums[frame.index]}. Right sum = ${frame.total} - ${frame.leftSum} - ${nums[frame.index]} = ${frame.rightSum}. Left ${frame.leftSum} and right ${frame.rightSum} differ, so this index is not a pivot.`
    case 'found':
      return `At index ${frame.index} the value is ${nums[frame.index]}. Right sum = ${frame.total} - ${frame.leftSum} - ${nums[frame.index]} = ${frame.rightSum}, which equals the left sum. ${frame.index === 0 ? 'No earlier index exists' : 'Every earlier index already failed'}, so this is the smallest pivot and the scan stops.`
    case 'advance':
      return frame.why
    case 'done':
      return frame.result === -1
        ? `${frame.why} The left sum ended at the full total ${frame.leftSum}, having passed every value without a balance.`
        : `${frame.why} The answer is ${frame.result}.`
    default:
      return frame.message
  }
}

function beatsFor(frames, run, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame, ...extra }))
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
    return beatsFor(trace.frames, trace, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), run, title)
  switch (id) {
    case 'build-start': return pick(f => f.phase === 'start')
    case 'check-sides': return pick(f => f.phase === 'check')
    case 'advance-left': return pick(f => f.phase === 'advance')
    case 'found': return pick(f => f.phase === 'found')
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, run, title)
  }
}

// Role of each cell: values already on the left, the current index, or still on the right.
// After an advance frame, the current value has just moved onto the left side.
function roleFor(frame, i) {
  if (frame.phase === 'start') return 'right'
  if (frame.phase === 'advance') return i <= frame.index ? 'left' : 'right'
  if (frame.phase === 'done' && frame.result === -1) return 'left'
  if (i === frame.index) return 'i'
  return i < frame.index ? 'left' : 'right'
}

function SideCompare({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const source = beat.run ?? run
  const nums = source?.input ?? []
  const active = frame.phase === 'start' || (frame.phase === 'done' && frame.result === -1) ? -1 : frame.index
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    <IndexedSequence label="nums (left side, index i, right side)" length={nums.length} active={active}
      valueAt={i => nums[i]} roleAt={i => roleFor(frame, i)} />
    <table aria-label="Side sums">
      <tbody>
        <tr><th scope="row">Total</th><td>{frame.total}</td></tr>
        <tr><th scope="row">Left sum</th><td>{frame.leftSum}</td></tr>
        <tr><th scope="row">Right sum</th><td>{frame.rightSum ?? '–'}</td></tr>
      </tbody>
    </table>
    <SideCompare compare={frame.compare} />
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own: [{beat.run.input.join(', ')}].</em></p>}
      {beat.frame && <BeatPicture beat={beat} run={run} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own: [{beats[0].run.input.join(', ')}].</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} run={run} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
