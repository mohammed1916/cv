// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs. Each one is made up for this visualizer, not taken from a problem statement.
export const edgeExamples = {
  single: [7],
  equal: [4, 4, 4],
  decreasing: [9, 7, 5],
  increasing: [1, 2, 4, 8],
  mixed: [3, 1, 3, 3, 2],
  dipRise: [5, 2, 6, 3, 7],
}

// Which authored example each text scene demonstrates. Scenes not listed here use the current run.
export const sceneExample = {
  'nondecreasing-rule': 'mixed',
  'edge-single': 'single',
  'edge-equal': 'equal',
  'edge-decreasing': 'decreasing',
  'edge-increasing': 'increasing',
  'edge-equal-tail': 'mixed',
  'edge-replace': 'dipRise',
  'edge-dip-rise': 'dipRise',
}

const TEXT = {
  'input-output': 'The input is a list of obstacle heights, from 1 to 14 values between 1 and 1000 in this visualizer. The output has one answer per position, giving the length of the longest valid course that ends there.',
  'expected-answer': 'Each position gets exactly one answer, so the output has the same length as the input. Every answer is at least 1, because the obstacle alone is a course.',
  'nondecreasing-rule': 'A course may repeat a height, because each obstacle must be taller than or the same height as the one before it. So equal heights extend a course rather than breaking it.',
  'edge-empty': 'An empty list is rejected before the loop starts, because a course needs at least one obstacle. The input check keeps the list between 1 and 14 heights.',
  'edge-single': 'One obstacle gives a course of length one, and nothing else can change that answer.',
  'edge-equal': 'When every height is equal, each obstacle can join the course before it, so the lengths count up.',
  'edge-decreasing': 'Each new obstacle is shorter than every earlier one, so it replaces the first tail and no course grows past length one.',
  'edge-increasing': 'Each new obstacle is at least as tall as the last, so it always extends the longest course.',
  'edge-equal-tail': 'A height equal to an existing tail extends a course, because the search moves past equal tails. A later shorter height then replaces a tail without growing the course.',
  'edge-replace': 'A shorter obstacle that lands inside the tails replaces a tail, which keeps the course length but lowers the height that later obstacles must beat.',
  'edge-dip-rise': 'After a dip lowers a tail, a later rise can still extend the lower course. The course started by the dip is the one that grows.',
  'tails-idea': 'tails[k] is the smallest last height of any non-decreasing course of length k+1. A low last height leaves room for more later obstacles to extend the course.',
  'binary-search-place': 'Because tails is sorted, the first tail taller than the obstacle can be found by binary search. Placing the obstacle there keeps the list sorted and records a course length of that position plus one.',
  'extend-or-replace': 'If the obstacle lands past the end, the longest course grows by one. Otherwise it replaces a taller tail, so the length stays the same but the tail becomes smaller.',
  'quadratic-dp': 'For each index, check every earlier obstacle that is not taller and take the best course found so far plus one. It is correct, but the work grows with the square of the number of obstacles.',
  'fenwick-by-height': 'Compress the heights and store the best course length for each height in a Fenwick tree. Each query is logarithmic, so the total is O(n log n), but the bookkeeping is heavier than the tails list.',
  'tails-search': 'Keep the tails list and search it with binary search for each obstacle. This avoids any extra tree and keeps one list of heights.',
  'chosen-strategy': 'The tails list gives O(n log n) time and O(n) space with a short loop. This visualizer follows that approach, and each placement step shows one binary search.',
}

const answerText = result => `[${result.join(', ')}]`

// Text beat for a requirement, intuition, alternative or selection scene. Edge scenes add the authored example's answer.
function textBeats(scene, run) {
  const key = sceneExample[scene.id]
  if (key) {
    const obstacles = edgeExamples[key]
    const { result } = buildTrace({ obstacles })
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For [${obstacles.join(', ')}] the answer is ${answerText(result)}.` }]
  }
  if (scene.id === 'input-output' && run) return [{ title: scene.title, narration: `${TEXT[scene.id]} The current input has ${run.input.obstacles.length} obstacles.` }]
  if (scene.id === 'expected-answer' && run) return [{ title: scene.title, narration: `${TEXT[scene.id]} For the current input the answer is ${answerText(run.result)}.` }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// One beat per trace frame for the implementation scenes; the walkthrough is not narrated here.
function placeBeats(run) {
  const frames = run.frames
  const beats = []
  frames.forEach((frame, index) => {
    if (frame.phase !== 'place') return
    const before = index > 0 ? frames[index - 1].tails : []
    const appended = frame.pos === before.length
    const second = appended
      ? `No tail is at least as tall as ${frame.x}, so it extends the longest course to length ${frame.pos + 1}.`
      : `It replaces tails[${frame.pos}], which was ${before[frame.pos]}, so a course of length ${frame.pos + 1} can end with the smaller height.`
    beats.push({
      title: 'Place obstacle',
      narration: `${frame.message} The binary search runs over the sorted tails list. ${second} ans records ${frame.ans[frame.ans.length - 1]} for index ${frame.i}.`,
      step: frame,
    })
  })
  return beats
}

function doneBeats(run) {
  return run.frames.filter(frame => frame.phase === 'done').map(frame => ({
    title: 'Result',
    narration: `The loop has placed every obstacle, so every position has a recorded course length. The answer is ${answerText(frame.ans)}. Each entry is the length of the longest valid course that ends at that index.`,
    step: frame,
  }))
}

// Beats for one scene. Implementation scenes need the current run; the others work without one.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') return []
  if (scene.id === 'place') return run ? placeBeats(run) : []
  if (scene.id === 'done') return run ? doneBeats(run) : []
  return textBeats(scene, run)
}

// Input check used by the tests and the edge-empty scene: the parser rejects empty lists.
export function acceptsInput(obstacles) {
  try { parseInput(JSON.stringify(obstacles)); return true } catch { return false }
}
