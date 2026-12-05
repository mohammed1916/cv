// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. None of them is copied from a problem statement.
export const edgeExamples = {
  single: { nums: [5], k: 5 },
  unitRun: { nums: [1, 1, 1], k: 1 },
  singletonTarget: { nums: [4, 2, 4], k: 4 },
  buildUp: { nums: [12, 3, 4], k: 12 },
  blocker: { nums: [3, 5, 3], k: 3 },
  noMatch: { nums: [2, 2], k: 3 },
}

// Which authored example each edge-case scene displays.
export const edgeSceneExample = {
  'edge-single-value': 'single',
  'edge-unit-values': 'unitRun',
  'edge-repeated-value': 'unitRun',
  'edge-target-singleton': 'singletonTarget',
  'edge-blocking-value': 'blocker',
  'edge-build-up': 'buildUp',
  'edge-no-match': 'noMatch',
}

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b))
const lcm = (a, b) => (a / gcd(a, b)) * b

// Every contiguous subarray whose LCM equals k. Computed independently of the trace, so the tests can cross-check it.
export function matchingSpans({ nums, k }) {
  const spans = []
  for (let i = 0; i < nums.length; i++) {
    let l = 1
    for (let j = i; j < nums.length; j++) {
      l = lcm(l, nums[j])
      if (l === k) spans.push({ from: i, to: j })
    }
  }
  return spans
}

// Scene narration for the implementation scenes, one trace phase each.
const PHASE_OF_SCENE = { 'extend-lcm': 'grow', 'count-hit': 'hit', 'stop-at-blocker': 'stop', 'return-count': 'done' }

const REASON = {
  grow: 'The subarray grows by one value, and its LCM is updated with that value. The LCM stays a divisor of k only while every value so far divides k.',
  hit: 'The LCM now equals k, so this subarray is one of the answers. Each matching subarray is counted once, at the position where it ends.',
  stop: 'A value that does not divide k can never sit inside a subarray whose LCM is k. Every longer subarray from this start contains it too, so the inner loop ends here.',
  done: 'Every start has been handled, so the counter holds the total number of matching subarrays.',
}

const NO_STEP = {
  grow: 'For this input, every extension either reaches k or is never taken, so no grow step is recorded. The next scene shows the case where a partial LCM stays below k.',
  hit: 'No subarray reaches an LCM of k for this input, so no match step is recorded. The count stays at zero until the answer is returned.',
  stop: 'Every value in this input divides k, so no start is cut short. The inner loop runs to the end of the array for every start.',
}

const TEXT = {
  'input-output': 'The input is an object with an array nums and a number k, given as JSON. The visualizer accepts from 1 to 10 values, each an integer from 1 to 12, and k is an integer from 1 to 24. The output is one number: how many contiguous subarrays have a least common multiple equal to k.',
  'expected-answer': 'For the current input, the answer is the count shown below. Each contiguous block of values whose LCM is k adds one to that count. The answer is an exact count, not a yes or no.',
  'subarray-rule': 'A subarray is a contiguous run of values, and its LCM is the least common multiple of all of them. A subarray counts only when that LCM is exactly k, not a multiple or a divisor of k. Two subarrays at different positions count separately, even when their values match.',
  'start-by-start': 'Fix a start position, then extend the subarray one value at a time to the right. Each extension is a new candidate, and every subarray is reached from exactly one start. The search becomes a walk from each start.',
  'divisor-gate': 'If a value does not divide k, no subarray containing it can have LCM k. The LCM of a set of values is a multiple of each value in it, so it could not equal k. That lets the walk stop without checking any longer subarray.',
  'lcm-grows': 'Adding a value can only keep the LCM the same or make it larger, because the LCM gains factors and never loses them. While every value divides k, the running LCM also divides k, so it can still reach k. Once a value fails the divisor test, no later extension can return to k.',
  'recompute-each': 'The direct method takes every subarray and computes its LCM from scratch. It is simple and clearly correct, but each subarray repeats work that a shorter one already did. With n values this costs about n cubed steps, each with a GCD.',
  'rolling-from-start': 'Fix the start, then update one running LCM as the end moves right. Each new value costs one GCD and one multiplication, so each start costs linear time. The divisor test ends the walk early whenever a value cannot divide k.',
  'distinct-lcm-per-end': 'For each end position, keep the set of distinct LCM values of the subarrays that end there. Every value in that set divides k, so the set stays small. Moving the end right only needs the next value applied to each stored LCM.',
  'chosen-strategy': 'Use a rolling LCM from each start, and stop as soon as a value fails the divisor test. The input has at most ten values, so the quadratic walk is fast, and it keeps only one running LCM at a time. Each match is added to the count as the walk reaches it.',
}

const EDGE = {
  'subarray-rule': TEXT['subarray-rule'],
  'edge-single-value': 'With one value, the only subarray is that value by itself. Its LCM is the value, so it counts exactly when the value equals k. The example below shows a single value that equals k.',
  'edge-unit-values': 'A value of 1 divides every number, so it never changes an LCM. A run of ones therefore has LCM 1, and when k is 1 every subarray of ones counts. The example below has three ones, which gives six matching subarrays.',
  'edge-repeated-value': 'Equal values are separate positions, so they produce separate subarrays. Repeating a value never changes the LCM of a run, so every extension of a repeated run keeps the same LCM. The example below uses three equal ones, and each of its subarrays is counted on its own.',
  'edge-target-singleton': 'A value equal to k counts by itself. Longer subarrays that include it still count as long as their LCM stays at k. The example below shows both kinds of match in one short list.',
  'edge-blocking-value': 'A value that does not divide k blocks every subarray that contains it. The LCM of such a subarray would be a multiple of that value, which cannot equal k. In the example, the middle value 5 is never inside a counted subarray.',
  'edge-build-up': 'Several values below k can combine to reach k, even when none of them equals k alone. Each one divides k, so the running LCM stays a divisor of k and grows toward it. The example below reaches 12 from the pair 3 and 4.',
  'edge-no-match': 'A count of zero is a valid answer when no subarray has LCM k. In the example both values are 2, and 2 does not divide 3, so the walk stops at the first value. The result is 0.',
  'edge-empty-input': 'An empty list of values is rejected by the input check, since the visualizer needs at least one value. With no values there are no subarrays, so no count is produced. The rejection happens before any step runs.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${REASON[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: NO_STEP[phase] ?? REASON[phase] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
