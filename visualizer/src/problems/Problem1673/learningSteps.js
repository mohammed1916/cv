// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching inputs for the edge-case scenes. They are authored here, not copied from any problem statement.
// `answer` is what the solver must return for `values` and `k`; the tests check it against buildTrace.
export const edgeExamples = {
  keepAll: { values: [4, 2, 9], k: 3, answer: [4, 2, 9] },
  singleChoice: { values: [5, 3, 8, 3], k: 1, answer: [3] },
  equalValues: { values: [2, 2, 2], k: 2, answer: [2, 2] },
  roomCheck: { values: [5, 4], k: 2, answer: [5, 4] },
}

const EDGE_SCENES = {
  'edge-keep-all': 'keepAll',
  'edge-single-choice': 'singleChoice',
  'edge-equal-values': 'equalValues',
  'edge-room-check': 'roomCheck',
}

// Implementation scenes map to the trace frame phases produced by buildTrace.
const FRAME_PHASES = {
  'start-stack': ['start'],
  'scan-values': ['scan'],
  'pop-larger': ['pop'],
  'push-or-skip': ['push'],
  'return-answer': ['done'],
}

const IMPLEMENTATION_LEAD = {
  'start-stack': 'The run begins with an empty stack and no value read yet.',
  'scan-values': 'Each value is read in order from left to right and compared with the top of the stack.',
  'pop-larger': 'While the top is larger than the new value and enough values remain, the top is removed.',
  'push-or-skip': 'A value that survives the pops joins the stack when there is room, and is skipped otherwise.',
  'return-answer': 'When the scan ends, the stack holds the answer.',
}

const NO_POP_TEXT = 'No pop happens for this input. Every top is either not larger than the new value, or removing it would leave too few values to fill k.'

const TEXT = {
  'input-output': 'You get a list of values and a number k. The answer is a subsequence of exactly k values, kept in their original left-to-right order. Among all such choices, the answer is the lexicographically smallest one.',
  'expected-answer': 'Lexicographic order compares two lists at the first position where they differ, and the smaller value there wins. Every answer has exactly k values, so the goal is to make the earliest chosen value as small as possible, then the next, and so on.',
  'output-size': 'The answer must hold exactly k values, no more and no fewer. Each value that is kept counts toward k, and each value that is dropped is simply skipped. The solver never lets the stack grow past k.',
  'keep-order': 'Chosen values must appear in the same order as in the input, so a subsequence cannot be rearranged. Dropping a value never moves the others. That is why the solver works left to right and only removes values from the top of its stack.',
  'smaller-first': 'Two candidate answers are compared from the front. The first position where they differ decides which one is smaller, and later positions do not matter. So a smaller value near the front is worth more than any value later on.',
  'edge-keep-all': 'When k equals the number of values, every value must be kept, so the answer is the input itself. The room check always fails here, because removing any value would leave too few places to fill. Nothing is popped and nothing is skipped.',
  'edge-single-choice': 'When k is 1, the answer is a single value, and the smallest choice is the minimum of the list. The 5 is popped when the 3 arrives, because one value remains for one place. The later 8 and second 3 are skipped, so the answer is [3].',
  'edge-equal-values': 'A pop needs the top to be strictly larger than the new value, so equal values never remove each other. All three 2s are read, and the stack keeps the first two because it has room for only two. The answer is [2, 2].',
  'edge-room-check': 'Removing 5 would leave only one value in play for two places, so the room check blocks the pop. The 5 stays, and the 4 is pushed after it. The answer is [5, 4], even though it is not sorted.',
  'value-limits': 'Each value is an integer from 0 to 1000, and the list holds between 1 and 40 values. k is an integer from 1 up to the length of the list. These limits keep the trace short enough to follow on screen.',
  'smaller-earlier': 'Earlier positions weigh more than later ones in lexicographic order. So when there is a choice, a smaller value at an earlier spot beats anything after it. Most of the work is getting the front of the answer right.',
  'stack-answer': 'The stack always holds the best candidate so far, with the smallest values toward the bottom. Each new value can join the top or replace larger values above the bottom. When the scan ends, the stack is the answer.',
  'why-pop': 'A larger value sitting before a smaller one is a poor choice, because the smaller value can take its place earlier. Removing the larger value lowers the front of the answer. The only limit is that enough values must remain to fill k.',
  'enumerate-all': 'Try every subsequence of length k, compare them, and keep the smallest. This is correct, but the number of subsequences grows very fast, so it only works for tiny lists. It is useful as a check, not as the final method.',
  'window-minimum': 'For each of the k answer positions, pick the smallest value in the window that still leaves enough values after it. This is correct and takes about n times k steps. The window is rescanned each time, so it is slower than the stack.',
  'stack-pop': 'Scan once, keep a stack, pop larger values only when there is room, and push until the stack has k values. Each value is pushed and popped at most once, so the cost is linear. This is the method the visualization traces.',
  'chosen-stack': 'The monotonic stack is chosen. It runs in one pass, each value moves in and out at most once, and the room check is a single comparison. Its steps match the trace one for one.',
}

// Trace scenes draw one beat per matching frame; a missing frame still gets a narrated beat.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const lead = IMPLEMENTATION_LEAD[scene.id]
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${lead} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${lead} ${NO_POP_TEXT}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export function edgeExampleFor(sceneId) {
  const key = EDGE_SCENES[sceneId]
  return key ? edgeExamples[key] : null
}
