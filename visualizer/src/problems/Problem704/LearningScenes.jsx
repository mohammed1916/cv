// Guided-story scenes for Binary Search. Every picture reuses the normal-view BinarySearchScene on a real
// frame from buildTrace, so the window, midpoint and comparison shown match the solver exactly.
import { buildTrace } from './algorithm.js'
import BinarySearchScene from './BinarySearchScene'

// Scene ids are declared here; storyGuide.json only lists phases.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-halving', title: 'Why one comparison discards half' },
  { id: 'build-start', title: 'Open the window over the whole array' },
  { id: 'build-iteration', title: 'One round: midpoint, compare, shrink' },
  { id: 'done', title: 'Return the index or -1' },
  { id: 'edge-absent', title: 'Target is not in the array' },
  { id: 'edge-single', title: 'Array with one value' },
  { id: 'edge-last', title: 'Target sits at the far right' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We get a list of distinct integers already sorted from smallest to largest, plus one value to look for. The task is to report the position of that value, or -1 if it never appears, while touching only a logarithmic number of positions rather than scanning them all.',
  'intuition-halving': 'Reason first: because the list is sorted, looking at any single position tells us more than whether it matches. If the value there is too small, every position to its left is also too small; if it is too large, every position to its right is too large. Probing the middle therefore throws away about half the remaining candidates each time.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-absent': { input: { nums: [-8, -2, 4, 11, 15], target: 7 }, answer: -1 },
  'edge-single': { input: { nums: [42], target: 42 }, answer: 0 },
  'edge-last': { input: { nums: [2, 6, 9, 13, 20, 31], target: 31 }, answer: 5 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration built only from fields the trace frame records.
function narrate(frame) {
  const { phase, left, right, mid, nums, target } = frame
  const value = mid !== null ? nums[mid] : null
  switch (phase) {
    case 'init':
      return `The window starts as the entire array, from index 0 to index ${right}, because nothing has been ruled out yet. We are hunting for ${target}.`
    case 'while_check':
      return left <= right
        ? `The window [${left}, ${right}] still holds ${right - left + 1} index(es), so another round is needed.`
        : `left = ${left} has moved past right = ${right}. No index is left to check, so the loop ends.`
    case 'calc_mid':
      return `The middle of [${left}, ${right}] is index ${mid}. Writing it as left + half the width keeps the sum small in languages with fixed-size integers.`
    case 'check_target':
      return `We read the value ${value} at index ${mid} and set it against ${target}. ${value === target ? 'They match.' : 'They differ, so we need the direction.'}`
    case 'found':
      return `Index ${mid} holds exactly ${target}, so the search stops and this index is the answer.`
    case 'check_less':
      return value < target
        ? `${value} is below ${target}. Since the list rises left to right, every index up to ${mid} is too small as well.`
        : `${value} is not below ${target}, so it must be above it.`
    case 'update_left':
      return `left jumps to ${left}, one past the midpoint. The window is now [${left}, ${right}], with ${Math.max(0, right - left + 1)} candidate(s) remaining.`
    case 'check_greater':
      return `${value} is above ${target}. Every index from ${mid} rightward is at least as large, so none of them can match.`
    case 'update_right':
      return `right drops to ${right}, one before the midpoint. The window is now [${left}, ${right}], with ${Math.max(0, right - left + 1)} candidate(s) remaining.`
    case 'done':
      return frame.foundIndex >= 0
        ? `The function hands back ${frame.foundIndex}, the position where ${target} was located.`
        : `The window emptied without a match, so the function hands back -1 to say ${target} is absent.`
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
  // Unknown scene id: show the whole search so the scene is never empty.
  return beatsFor(frames, title)
}

function BeatView({ beat, run }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <BinarySearchScene run={run} step={frame} />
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
