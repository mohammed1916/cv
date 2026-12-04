// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  singleA: 'a',
  singleB: 'b',
  allA: 'aaa',
  abab: 'abab',
  ba: 'ba',
  aab: 'aab',
}

// Reference check used by the node test and the edge scenes: true when no a follows a b.
export function allAsBeforeBs(s) {
  let seenB = false
  for (const ch of s) {
    if (ch === 'b') seenB = true
    else if (seenB) return false
  }
  return true
}

const TEXT = {
  'input-output': 'The input is a string of 1 to 100 letters, and each letter is either a or b. The answer is true when every a appears before every b, and false when any a comes after a b.',
  'expected-answer': 'The answer depends only on the order of the letters. Counting the letters does not change the result, because a single a after a b is enough to fail.',
  'rule-a-before-b': 'Every a must appear before every b. Equal letters may sit next to each other, but no a may come after the first b. A string with only one kind of letter satisfies the rule.',
  'edge-single-a': 'A string with one letter a has no b to come before, so nothing can break the order. The answer is true.',
  'edge-single-b': 'A string with one letter b has no a at all, so no a can appear late. The answer is true.',
  'edge-all-a': 'A string of only a letters contains no b, so every a trivially comes before every b. The answer is true.',
  'edge-all-b': 'A string of only b letters contains no a, so no a can come after a b. The answer is true, the same as the single b example.',
  'edge-a-after-b': 'In abab the second letter is b and the third letter is a, so that a comes after a b. The answer is false, and the first violation is enough to decide it.',
  'edge-b-then-a': 'In ba the only b comes first and the only a comes last, so the a is out of place. This is the shortest string that fails the rule.',
  'edge-ordered-mixed': 'In aab both a letters come before the single b. The string mixes both letters and still satisfies the rule, so the answer is true.',
  'edge-length-limit': 'The input must have at least one letter and no more than 100. Empty input is rejected before any step runs, so there is no string to check.',
  'intuition-order-sweep': 'Read the letters from left to right, because the order is the only thing that matters. Each letter is judged against the letters already read. This keeps the check to one pass over the string.',
  'intuition-first-b-boundary': 'The first b marks a boundary: every a before it is fine, and every a after it is a violation. Once a b has appeared, the rest of the string is either b letters or a violation. That single fact is what the scan needs to remember.',
  'intuition-stop-at-violation': 'The first a after a b already decides the answer as false. Reading further cannot make the order valid again. So the scan may stop at the first violation.',
  'alt-last-a-first-b': 'Find the position of the last a and the position of the first b, then compare them. The rule holds exactly when the last a comes before the first b. This works, but it needs two searches before the comparison.',
  'alt-sorted-copy': 'Sort the letters so that every a comes first, then compare the result with the original string. The rule holds exactly when the string is already in sorted order. This is correct, but sorting costs more than a single pass.',
  'alt-pairwise-check': 'Compare every pair of positions where one letter is a and the other is b, and check the order of each pair. Every pair is examined, so the work grows with the square of the length. It is correct but slower than needed.',
  'chosen-strategy': 'Scan once from left to right and keep one flag that says whether a b has been seen. An a while the flag is set returns false; otherwise the answer is true. Each letter is read exactly once.',
}

// The trace frame kinds for each implementation scene. Frames carry a `phase` field.
const FRAME_PHASES = {
  scan: ['scan'],
  seen: ['seen'],
  fail: ['fail'],
  done: ['done'],
}

// Narration for each trace scene. Two sentences explain the scene, then the step's own message is appended.
const TRACE_REASON = {
  scan: 'Each letter is read once, from left to right. While no b has appeared, an a is allowed.',
  seen: 'The first b turns the flag on. From this point on, any a would be out of place.',
  fail: 'An a was read while the flag is on, so it sits after a b. The answer is decided as false and the scan stops.',
  done: 'The scan has finished without a violation, or it stopped at one. The final answer is returned.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: `${TRACE_REASON[scene.id]} ${step.message}`,
        step,
      }))
    }
    return [{ title: scene.title, narration: `This scene has no matching step for the current string. ${TRACE_REASON[scene.id]}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
