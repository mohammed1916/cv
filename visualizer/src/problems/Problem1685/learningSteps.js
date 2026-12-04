// Pure scene logic for 1685: narration and edge example inputs. No JSX here.

export const edgeExamples = {
  single: [5],
  allEqual: [4, 4, 4, 4],
  twoExtremes: [-100, 100],
  negativeDuplicates: [-7, -2, -2, 3],
  spread: [0, 1, 3, 8, 20],
}

// Implementation scenes map one-to-one onto the trace phases in algorithm.js.
const PHASE_OF = {
  'impl-start': 'start',
  'impl-scan': 'scan',
  'impl-add': 'add',
  'impl-move': 'move',
  'impl-done': 'done',
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

function narrateFrame(step) {
  const s = step.snapshot
  switch (step.phase) {
    case 'start':
      return `The total of all ${s.n} values is ${s.total}. Nothing sits before index 0, so the running sum starts at 0. The walk begins at the first index.`
    case 'scan':
      return `Index ${s.index} holds ${s.value}. It has ${plural(s.below, 'value')} before it with sum ${s.before}, and ${plural(s.above, 'value')} after it with sum ${s.after}. The after-sum comes from the total, so no second scan is needed.`
    case 'add':
      return `The left gap is ${s.value} × ${s.below} − ${s.before} = ${s.leftGap}. The right gap is ${s.after} − ${s.value} × ${s.above} = ${s.rightGap}. Together they give the answer at index ${s.index}, which is ${s.answer}.`
    case 'move':
      return `Add ${s.value} to the running sum, so it becomes ${s.before}. Index ${s.index + 1} will count ${s.value} as a value before it. Only the left side changes; the total stays the same.`
    case 'done':
      return `Every index now has its answer: [${s.result.join(', ')}]. The whole array was handled in one left-to-right pass.`
    default:
      return step.message
  }
}

const TEXT = {
  'problem-input': () => 'You receive a sorted array of integers. For each index, the answer is the sum of the distances from that value to every value in the array. The visual takes the array as a JSON list, and the walkthrough uses that same list.',
  'expected-answer': run => `The output has one number per input value, in the same order. For this run the answer is [${run.result.join(', ')}]. Each entry is a sum of distances, so it is never negative.`,
  'req-sorted-input': () => 'The array is sorted in non-decreasing order, and the method relies on that. Every value before index i is no larger than value i. Every value after index i is no smaller.',
  'req-self-zero': () => 'A value compared with itself contributes a distance of 0, so it adds nothing to its own answer. Only the other values change the sum. Every index is still answered, even when its value repeats.',
  'req-one-answer-per-index': () => 'The output has exactly one entry per index, in the same position as the input. Do not sort or reorder the answers. The walkthrough fills the answer list from left to right.',
  'req-absolute-gap': () => 'The distance between two values is the larger minus the smaller. For sorted values, the later value is always the larger one. That lets each side drop the absolute-value bars.',
  'edge-one-value': () => 'A single value has no other value to compare with, so its answer is 0. The visual input asks for at least two values, so this case is shown as a direct example. The formula still gives 0 because both sides are empty.',
  'edge-all-equal': () => 'When every value is equal, the left gap and the right gap are both 0. Each side sum equals its count times the value, so the gaps vanish. This checks that repeated values do not break the split.',
  'edge-two-extremes': () => 'With only two values, each index has exactly one other value to compare with. The answer at each index is the distance between the two values. Both answers are the same, because the distance from a to b equals the distance from b to a.',
  'edge-negative-duplicates': () => 'Negative values and repeated values are where a sign mistake is easy to make. Subtracting value times count from a sum must respect the sorted split. This example checks that every gap stays non-negative.',
  'intuition-split': () => 'Fix one index and split the array into the values before it and the values after it. Because the array is sorted, every value on the left is at most the current value and every value on the right is at least it. So the sign of each difference is known without computing absolute values.',
  'intuition-side-gaps': () => 'The left side contributes value × count − sum, where sum is the total of the left values. The right side contributes sum − value × count. Adding the two gives the answer at that index.',
  'intuition-running-sum': () => 'Moving one index to the right changes the split by one value only. The left sum gains the old value, and the right sum is the total minus the left sum and the current value. One running total replaces a rescan of the whole array.',
  'alt-all-pairs': () => 'The most direct method compares every index with every other index. It is easy to check, but it takes O(n²) time. With at most twelve values in this visual that is fine, yet the same work grows fast for large arrays.',
  'alt-rescan-split': () => 'For each index, you could rebuild the left and right sums by scanning the whole array again. This gives the same answer but repeats the same additions many times. Each rescan costs O(n), so the total is O(n²).',
  'alt-two-arrays': () => 'You could first build a full prefix-sum array and a full suffix-sum array, then combine them. That takes O(n) time and O(n) extra memory for the two arrays. It works, but the running total needs no separate arrays.',
  'sel-running-totals': () => 'Choose one total and one running prefix sum. Each index costs constant extra work, so the whole array takes O(n) time. The implementation scenes trace this approach.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF[scene.id]
  if (phase) {
    return (run.frames ?? [])
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text(run) }] : []
}
