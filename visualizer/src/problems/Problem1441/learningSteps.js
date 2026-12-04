// Scene-to-frame mapping for the guided story. Pure JS, no JSX, so the node test can import it directly.

// Fixed teaching inputs for the edge-case scenes. They are authored for this page, not copied from any statement.
// `ops` is the operation list the solver must return for `target` and `n`; the tests replay it to confirm.
const pairs = count => Array.from({ length: count }, () => ['Push', 'Pop']).flat()

export const edgeExamples = {
  single: { target: [1], n: 1, ops: ['Push'] },
  fullStream: { target: [1, 2, 3, 4, 5], n: 5, ops: ['Push', 'Push', 'Push', 'Push', 'Push'] },
  firstSkipped: { target: [2, 3], n: 3, ops: ['Push', 'Pop', 'Push', 'Push'] },
  longGap: { target: [6], n: 6, ops: [...pairs(5), 'Push'] },
  consecutive: { target: [3, 4], n: 4, ops: ['Push', 'Pop', 'Push', 'Pop', 'Push', 'Push'] },
  alternating: { target: [2, 4, 6], n: 6, ops: ['Push', 'Pop', 'Push', 'Push', 'Pop', 'Push', 'Push', 'Pop', 'Push'] },
  stopsEarly: { target: [1, 2], n: 5, ops: ['Push', 'Push'] },
  largest: { target: [100], n: 100, ops: [...pairs(99), 'Push'] },
}

// Each edge-case scene shows one of the examples above.
export const EDGE_SCENES = {
  'edge-single-value': 'single',
  'edge-full-stream': 'fullStream',
  'edge-first-skipped': 'firstSkipped',
  'edge-long-gap': 'longGap',
  'edge-consecutive-values': 'consecutive',
  'edge-alternating-gaps': 'alternating',
  'edge-stops-early': 'stopsEarly',
  'edge-largest-n': 'largest',
}

// Implementation scenes map to the trace frame phases produced by buildTrace.
const FRAME_PHASES = {
  'impl-advance': ['advance'],
  'impl-skip': ['skip'],
  'impl-take': ['take'],
  'impl-answer': ['answer'],
}

const IMPLEMENTATION_LEAD = {
  'impl-advance': 'The loop takes the next value the target needs.',
  'impl-skip': 'Each value below the target value is skipped with one Push and one Pop.',
  'impl-take': 'The target value is pushed and stays on the stack.',
  'impl-answer': 'When the target is complete, the operation list is returned.',
}

const TEXT = {
  'input-output': 'The input is an object with a target list and n. The target is strictly increasing, uses values from 1 to n, and has at least one value. The output is the list of Push and Pop operations that builds the target from the stream 1 up to n.',
  'expected-answer': 'Each stream value is either pushed and kept, or pushed and popped at once. The kept values, read from bottom to top, must equal the target exactly. The answer is the operation list that produces that stack.',
  'stream-rule': 'Numbers are read from the stream in order: 1, then 2, then 3, and so on. A number that is not in the target must be pushed and then popped, so it never stays on the stack. A number in the target is pushed and left in place. Reading stops once the last target value is kept.',
  'edge-single-value': 'The smallest input has n equal to 1 and a target of just [1]. The stream has one value, and it is the target value, so nothing is skipped. The answer has 1 operation, a single Push.',
  'edge-full-stream': 'Here the target is every value from 1 to n, so the target has no gaps. Every stream value is kept, so no value is ever popped. The answer has 5 operations, all of them Push.',
  'edge-first-skipped': 'The target starts at 2, so the stream value 1 is not wanted. It must be pushed and popped before 2 can be pushed. The answer has 4 operations: Push, Pop, Push, Push.',
  'edge-long-gap': 'The target is the single value 6, so the stream values 1 through 5 are all skipped. Each skipped value costs one Push and one Pop. The answer has 11 operations: five Push-Pop pairs and then one Push.',
  'edge-consecutive-values': 'Targets 3 and 4 are adjacent, so no stream value sits between them. Only the values 1 and 2 are skipped before 3. Once 3 is kept, 4 is the next stream value, so it is pushed directly with no pop. The answer has 6 operations.',
  'edge-alternating-gaps': 'The target 2, 4, 6 has one skipped value before each kept value. Every gap costs a Push and a Pop, and each kept value is then pushed. The answer has 9 operations, three groups of Push, Pop, Push.',
  'edge-stops-early': 'The target ends at 2 while n is 5, so the values 3, 4 and 5 are never read. The process stops as soon as the last target value is kept. The answer has 2 operations, and the stream is not finished.',
  'edge-largest-n': 'The largest allowed n is 100, and the target here is the single value 100. Values 1 through 99 are each skipped with a Push and a Pop. The answer has 199 operations: 99 Push-Pop pairs and one final Push.',
  'intuition-in-order': 'The stream can only be read from left to right, so each value must be handled when it is read. Because a stack only lets you remove its top, a value can be undone only right after it was pushed. That is why a skipped value is pushed and popped immediately, before the next value is read.',
  'intuition-keep-or-undo': 'A pop has to undo exactly the push it follows, and that is only true while the value is still on top. So a value that must stay is never popped, and a value that must go is popped at once. Each decision uses only the target and the current stream value.',
  'intuition-pointer': 'The next value the target wants tells you how far the stream must advance. One pointer for the next unread stream value is enough to know how many values to skip. The pointer moves forward once per value and never goes back.',
  'alt-brute-force': 'Try every sequence of Push and Pop operations, replay each one against the stream, and keep the one whose stack equals the target. There are about 4 to the power of n candidate sequences, so the cost grows exponentially. It is easy to state but far too slow beyond very small n.',
  'alt-set-membership': 'Put the target values in a set and walk the stream from 1 to n. For each value, push it, and pop it again if the set does not contain it. This is linear in n, but it needs an extra set, so it uses more memory than the pointer walk.',
  'alt-pointer-walk': 'Walk the stream once while keeping an index into the target. For each target value, skip the stream values below it with Push and Pop pairs, then keep it. The time is O(n), and the only extra space is the stack, which ends up holding the target.',
  choice: 'The pointer walk is chosen. It needs no set and no search, and its operations come straight from the target in order. It runs in linear time with the stack as its only state, so it is the simplest correct option.',
}

// Trace beat for the implementation scenes: one narrated beat per frame of the matching phase.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const lead = IMPLEMENTATION_LEAD[scene.id]
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${lead} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${lead} No value in this input reaches this step, so nothing is written here.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
