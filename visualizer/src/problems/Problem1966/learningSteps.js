// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from a problem statement.
export const edgeExamples = {
  sorted: [1, 2, 3, 4, 5],
  reverse: [5, 4, 3, 2, 1],
  singleton: [7],
  frontMaximum: [9, 1, 2, 3],
  oneSurvivor: [1, 3, 2],
  extremes: [-10000, 10000],
}

const EDGE = {
  'edge-sorted': { example: 'sorted', text: n => `Each value is larger than everything before it and smaller than everything after it. So every position is guaranteed, and the count is ${n}. Sorted input is the case where the pivot never matters.` },
  'edge-reverse': { example: 'reverse', text: n => `In a strictly decreasing array, every value has a larger value on its left, so no position can be certified. The count is ${n}. The left-side test rules out every position.` },
  'edge-singleton': { example: 'singleton', text: n => `With one value there is nothing on either side, so both conditions hold trivially. The only position is guaranteed, and the count is ${n}.` },
  'edge-front-maximum': { example: 'frontMaximum', text: n => `The 9 at the front has smaller values on its right, so it fails. Every later value has 9 on its left, which is larger than it, so each of them fails too. The count is ${n}.` },
  'edge-one-survivor': { example: 'oneSurvivor', text: n => `The 1 has only larger values on its right, so it survives. The 3 has a smaller value on its right, and the 2 has a larger value on its left, so both fail. The count is ${n}.` },
  'edge-extremes': { example: 'extremes', text: n => `Negative and positive limits are ordinary values, compared the same way as any others. Each has nothing on the wrong side, so both are guaranteed. The count is ${n}.` },
  'edge-empty': { example: null, text: () => 'The problem needs at least one value. The visualizer rejects an empty array before any trace step runs, so there is no position to certify.' },
  'edge-duplicates': { example: null, text: () => 'The visualizer rejects repeated values, because the strict comparisons assume every value is distinct. With a repeat, a "smaller than" test can no longer decide the position cleanly.' },
}

const show = v => (Number.isFinite(v) ? String(v) : v < 0 ? '-infinity' : 'infinity')

// Requirement scenes: one beat per edge case, using a fixed authored example where the case needs one.
function edgeBeat(scene) {
  const spec = EDGE[scene.id]
  if (!spec.example) return [{ title: scene.title, narration: spec.text() }]
  const nums = edgeExamples[spec.example]
  const { result } = buildTrace({ nums })
  return [{ title: scene.title, narration: spec.text(result), nums, result }]
}

// Implementation scenes: one beat per trace frame of the matching phase.
function implementationBeats(scene, run) {
  const nums = run.input.nums
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) {
    const note = scene.id === 'prefix' || scene.id === 'suffix'
      ? 'A single value has no neighbours on this side, so this sweep records nothing.'
      : scene.title
    return [{ title: scene.title, narration: note }]
  }
  return frames.map(frame => {
    let narration
    if (frame.phase === 'prefix') {
      narration = `Scan left to right and carry the largest value seen so far. ${frame.message}`
    } else if (frame.phase === 'suffix') {
      narration = `Scan right to left and carry the smallest value seen so far. ${frame.message}`
    } else if (frame.phase === 'check') {
      narration = `Position ${frame.i} holds ${nums[frame.i]}. It is guaranteed only when ${show(frame.leftMax[frame.i])} is below it and ${show(frame.rightMin[frame.i])} is above it. ${frame.message}`
    } else {
      narration = `Every position has been checked. ${frame.message}`
    }
    return { title: scene.title, narration, step: frame }
  })
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.id.startsWith('edge-')) return edgeBeat(scene)
  if (['prefix', 'suffix', 'check', 'done'].includes(scene.id)) {
    if (!run) return []
    return implementationBeats(scene, run)
  }
  if (scene.id === 'input-output') {
    const n = run ? run.input.nums.length : 0
    return [{ title: scene.title, narration: `The input is an array of distinct integers, given as JSON. The output is how many values a binary search would find from any starting pivot. This visualizer accepts up to 12 values${n ? `, and this input has ${n}` : ''}.` }]
  }
  if (scene.id === 'expected-answer') {
    return [{ title: scene.title, narration: `For the current input, the answer is ${run ? run.result : 'not yet known'}. That count is the number of positions whose value is guaranteed.`, result: run?.result }]
  }
  const TEXT = {
    'intuition-certificate': 'A value is guaranteed when everything to its left is smaller and everything to its right is larger. Under that condition, every probe the search makes either lands on the value or on a side where the value remains. Only the two sides of each position need checking.',
    'intuition-two-sides': 'Each position needs only two numbers: the largest value on its left and the smallest value on its right. Those two numbers summarize the whole side, so the full side never has to be rescanned.',
    'intuition-linear': 'Those two summaries can be built with one sweep from each end. After that, each position is checked in constant time, so the whole method costs about one step per value.',
    'alt-pivot-paths': 'One direct approach tries every possible search path and keeps the values found on all of them. It follows the definition exactly, but the number of paths grows quickly with the length of the array.',
    'alt-scan-each-side': 'For each position, scan every value on its left and right. This is correct and short to write, but the same values are scanned again and again, so the work grows with the square of the length.',
    'alt-sorted-copy': 'Sort a copy of the array. A position is guaranteed when the first i values are the i smallest and the value there is the next smallest. This is correct, but the sort adds a cost that the two sweeps avoid.',
    'chosen-strategy': 'Build prefix maxima and suffix minima in two sweeps, then check each position once. This takes linear time and uses exactly the two summaries described in the intuition.',
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
