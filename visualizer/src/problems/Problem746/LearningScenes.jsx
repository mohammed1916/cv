// Guided-story scenes for Min Cost Climbing Stairs. Every picture reuses the normal-view
// MinCostClimbingStairsScene on a real frame from buildTrace, so the cost row, dp row and the two
// candidates shown are exactly what the solver computed.
import { buildTrace } from './algorithm.js'
import MinCostClimbingStairsScene from './MinCostClimbingStairsScene'

// Scene ids are declared here; storyGuide.json only lists phases.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are minimising' },
  { id: 'intuition-last-move', title: 'Reason first: look at the last move' },
  { id: 'build-start', title: 'Seed the two free starting steps' },
  { id: 'build-iteration', title: 'One step: two candidates, keep the cheaper' },
  { id: 'done', title: 'Read the answer at the top' },
  { id: 'edge-two', title: 'Only two steps' },
  { id: 'edge-zeros', title: 'Free steps the climber can hop between' },
  { id: 'edge-equal', title: 'Equal costs produce ties' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Each stair carries a price that is paid when the climber steps off it. The climber may begin on either of the two lowest stairs without paying anything, moves up one or two stairs at a time, and wants to stand just above the last stair. We want the smallest total price over all possible routes.',
  'intuition-last-move': 'Reason first: any route that ends on position i must have made its final move from i - 1 or from i - 2, paying the price of the stair it left. So the cheapest way to reach i is the cheaper of those two options, and every earlier position can be settled before i is needed. Filling a table from the bottom up therefore never has to revisit a choice.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-two': { input: [11, 5], answer: 5 },
  'edge-zeros': { input: [0, 8, 0, 8, 0], answer: 0 },
  'edge-equal': { input: [3, 3, 3, 3], answer: 6 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration built only from fields the trace frame records.
function narrate(frame) {
  const { phase, i, one, two, dp, cost } = frame
  const n = cost.length
  switch (phase) {
    case 'init':
      return `There are ${n} stairs, so the table has ${n + 1} slots, the last one standing for the top. Starting on stair 0 or stair 1 is free, so both slots begin at 0 and every other slot is still unknown.`
    case 'loop':
      return `Position ${i} is next. The only ways to land here are a single move from ${i - 1} or a double move from ${i - 2}, and both of those slots are already filled (${dp[i - 1]} and ${dp[i - 2]}).`
    case 'compute-one':
      return `Single move: we stood at ${i - 1} for ${dp[i - 1]} and pay ${cost[i - 1]} to leave it, so arriving this way costs ${one}.`
    case 'compute-two':
      return `Double move: we stood at ${i - 2} for ${dp[i - 2]} and pay ${cost[i - 2]} to leave it, so arriving this way costs ${two}.`
    case 'assign':
      return one === two
        ? `Both routes cost ${one}, so either works and slot ${i} becomes ${dp[i]}.`
        : `${Math.min(one, two)} beats ${Math.max(one, two)}, so the ${one < two ? 'single' : 'double'} move wins and slot ${i} becomes ${dp[i]}.`
    case 'done':
      return `Every slot through ${n} is filled. Slot ${n} is the position just above the last stair, so its value, ${dp[n]}, is the cheapest total price to reach the top.`
    default:
      return frame.why ?? frame.message
  }
}

function beatsFor(frames, title) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame }))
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
    return beatsFor(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'build-start') return beatsFor(frames.filter(f => f.phase === 'init'), title)
  if (id === 'build-iteration') return beatsFor(frames.filter(f => f.phase !== 'init' && f.phase !== 'done'), title)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'done'), title)
  // Unknown scene id: show the whole run so the scene is never empty.
  return beatsFor(frames, title)
}

function BeatView({ beat, run }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <MinCostClimbingStairsScene run={run} step={frame} />
    {frame.compare && <p>Comparison: {frame.compare.left.label} = {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={beat.run ?? run} />)}</ol>
  </>
}
