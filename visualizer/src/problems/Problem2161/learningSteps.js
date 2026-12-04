// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are our own, not copied from any problem statement.
export const edgeExamples = {
  single: { nums: [4], pivot: 4 },
  allEqual: { nums: [7, 7, 7], pivot: 7 },
  noEqual: { nums: [3, 9, 1], pivot: 5 },
  pivotOutside: { nums: [8, 6, 2], pivot: 9 },
  negativePivot: { nums: [-3, 0, -3, 5], pivot: -3 },
  orderKept: { nums: [5, 1, 5, 1], pivot: 5 },
}

export function groupOf(value, pivot) {
  if (value < pivot) return 'smaller'
  if (value === pivot) return 'equal'
  return 'larger'
}

// The three groups for an input, each in original order, and the joined answer.
export function splitGroups(nums, pivot) {
  const smaller = []
  const equal = []
  const larger = []
  for (const value of nums) {
    const group = groupOf(value, pivot)
    if (group === 'smaller') smaller.push(value)
    else if (group === 'equal') equal.push(value)
    else larger.push(value)
  }
  return { smaller, equal, larger, result: [...smaller, ...equal, ...larger] }
}

const RELATION = { smaller: 'below', equal: 'equal to', larger: 'above' }

// Implementation scenes map to trace phases. A scene with no matching frame falls back to its text below.
const IMPLEMENTATION = {
  scan: ['scan'],
  group: ['group'],
  done: ['done'],
}

const IMPLEMENTATION_FALLBACK = {
  scan: 'Every value is below the pivot in this input, so no value reaches the equal or larger branch. The scan step has nothing to show here.',
  group: 'No value is below the pivot in this input, so the smaller group stays empty. Every value is placed by the equal or larger branch instead.',
  done: 'The three groups are joined in order. Each group keeps the order it was read in.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with an array nums and an integer pivot. The output is the same values in a new order: smaller than the pivot first, then equal to it, then larger. Values keep the relative order they had in nums.',
  'expected-answer': 'The expected answer is the rearranged array. It is built by joining the smaller, equal and larger groups in that order. The scene shows the answer for the current input.',
  'pivot-rule': 'Every value is compared with the pivot exactly once. It lands in exactly one of three groups: smaller, equal or larger. The answer is the three groups joined in that order.',
  'edge-all-larger': 'When every value is above the pivot, every value lands in the larger group. The smaller and equal groups stay empty. Since the larger group keeps its order, the result is the original array.',
  'edge-input-limits': 'The input must hold between 1 and 30 integers, each with absolute value at most 100. The pivot is an integer from -100 to 100. An empty nums array is rejected before any step runs.',
  'three-groups':'Sorting the whole array would also work, but it changes more than we need. A single pass can place each value into one of three groups instead. Each group is then just a list that grows in order.',
  'stable-order':'The problem asks that each group keep its original order. Appending to the end of a list as we scan keeps that order automatically. A value never has to move once it is placed.',
  'join-groups':'The answer is the three groups joined in the order smaller, equal, larger. Joining them does not change the order inside any group. So one pass plus one join gives the whole result.',
  'sort-by-group': 'A stable sort by group rank also gives the answer, because JavaScript and Python sorts keep equal keys in their original order. It costs O(n log n) because it compares values, while the three-group pass needs one scan.',
  'three-filters': 'Run three separate filters, one for each group, and join their results. This is correct and easy to read. It scans the array three times, though, so the work is about three passes instead of one.',
  'in-place-partition': 'A two-pointer partition swaps values in place, like the Dutch national flag method. It uses O(1) extra space, but swapping breaks the required order inside each group. So it is the wrong tool for this problem.',
  'chosen-strategy': 'Use one pass that appends each value to a smaller, equal or larger list. Then join the three lists in that order. This takes O(n) time and O(n) extra space, and it keeps each group in order.',
}

const EDGE = {
  'edge-single-value': 'With one value there is nothing to reorder. That value lands in the equal group when it matches the pivot, and in the smaller or larger group otherwise. The array comes back unchanged.',
  'edge-all-equal': 'When every value equals the pivot, all values go into the equal group. The smaller and larger groups stay empty. The equal group keeps its order, so the result is the original array.',
  'edge-no-value-equal': 'When no value equals the pivot, the equal group is empty and the array splits into two groups. The example has pivot 5 with values 3, 9 and 1. The answer is 3, 1, 9.',
  'edge-pivot-outside-range': 'When every value is below the pivot, every value lands in the smaller group. The equal and larger groups stay empty. The example has pivot 9 with values 8, 6 and 2, so the answer is 8, 6, 2.',
  'edge-negative-pivot': 'Negative values compare with the pivot exactly like positive ones. Here the pivot is -3, so both copies of -3 go to the equal group. The 0 and the 5 are larger, so they follow in their original order: -3, -3, 0, 5.',
  'edge-order-kept': 'Equal values are not merged or reordered within their group. The pivot is 5 and the array is 5, 1, 5, 1. The smaller group keeps 1, 1 and the equal group keeps 5, 5, so the answer is 1, 1, 5, 5.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = IMPLEMENTATION[scene.id]
  if (phases) {
    if (!run) return []
    const { pivot } = run.input
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (!steps.length) return [{ title: scene.title, narration: IMPLEMENTATION_FALLBACK[scene.id] }]
    return steps.map(step => ({
      title: scene.title,
      narration: step.phase === 'done'
        ? `The three groups are joined in order: smaller, equal, larger. ${step.output.join(', ')} is the answer. Each group keeps the order it was read in.`
        : `Position ${step.i} holds ${run.input.nums[step.i]}, which is ${RELATION[groupOf(run.input.nums[step.i], pivot)]} the pivot ${pivot}. It joins the ${groupOf(run.input.nums[step.i], pivot)} group after the values already placed there.`,
      step,
    }))
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
