// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching examples for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  finalKey: { nums: [3, 7, 3], key: 3 },
  consecutiveKeys: { nums: [4, 4, 4, 9], key: 4 },
  pairOnly: { nums: [200, 0], key: 200 },
  zeroFollower: { nums: [5, 0, 5, 0, 6], key: 5 },
  farOccurrence: { nums: [2, 8, 8, 2, 9, 2, 9, 9], key: 2 },
  leaderChanges: { nums: [1, 3, 1, 4, 1, 4, 1, 3, 1, 3], key: 1 },
}

// Which edge-case scene uses which authored example.
const EDGE = {
  'edge-final-key': {
    example: 'finalKey',
    narration: 'If key sits at the last position, there is no value after it, so that occurrence adds nothing. In the example [3,7,3] with key 3, the only pair that starts with 3 is the first one, so the follower 7 wins. The answer is 7.',
  },
  'edge-consecutive-keys': {
    example: 'consecutiveKeys',
    narration: 'When key sits next to another key, the follower is key itself, and it is counted like any other value. In [4,4,4,9] with key 4, the value 4 follows key twice and 9 follows key once. The answer is 4.',
  },
  'edge-single-pair': {
    example: 'pairOnly',
    narration: 'The smallest useful array has two values, which makes exactly one pair. That pair alone decides the answer. In [200,0] with key 200, the only follower is 0, so the answer is 0.',
  },
  'edge-zero-follower': {
    example: 'zeroFollower',
    narration: 'Zero is a valid value, so a follower of 0 is counted in the tally like any other number. In [5,0,5,0,6] with key 5, the followers are 0, 0 and 6 is not after a 5, so zero wins with two followers. The answer is 0.',
  },
  'edge-non-adjacent': {
    example: 'farOccurrence',
    narration: 'Occurrences far apart do not combine, because only the value immediately after each key counts. In [2,8,8,2,9,2,9,9] with key 2, the 8 at position 2 sits after another 8, so it cannot count. The followers of 2 are 8, 9 and 9, so the answer is 9.',
  },
  'edge-non-key-predecessor': {
    example: 'farOccurrence',
    narration: 'A pair whose left value is not the key is skipped, even when its right value appears often. In [2,8,8,2,9,2,9,9] with key 2, the pairs (8,8), (8,2) and (9,9) are skipped. Only pairs that start with 2 are tallied.',
  },
  'edge-leader-changes': {
    example: 'leaderChanges',
    narration: 'The leader is the value with the highest tally so far, and it can change during the scan. In [1,3,1,4,1,4,1,3,1,3] with key 1, 3 leads first, 4 overtakes it with its second follower, and 3 takes the lead back with its third. The answer is 3.',
  },
  'edge-running-best': {
    example: 'leaderChanges',
    narration: 'The stored best moves up only when a tally is strictly greater than the best so far. A tally that only matches the best leaves the stored answer unchanged. The problem guarantees one most frequent value, so no tie rule is needed, and the last strict improvement is the answer.',
  },
}

const TEXT = {
  'input-output': 'The input is a JSON object with an array nums of 2 to 14 integers from 0 to 200, and an integer key that appears in nums. The output is one integer: the value that most often comes directly after key. Only neighbouring positions matter, so the array is read as pairs from left to right.',
  'expected-answer': 'For the current input, the answer is the value that follows key most often. The problem guarantees a single most frequent value, so the answer is never a tie. The result below comes from the same trace used by the walkthrough.',
  'follow-rule': 'A pair is two neighbouring positions, i and i + 1. The pair counts only when its left value equals key, and then its right value gains one follower. Other pairs never change the tally.',
  'pair-view': 'Lay the array out as overlapping pairs: (nums[0], nums[1]), then (nums[1], nums[2]), and so on. Each pair has a left value and a right value. The key matters only when it sits on the left.',
  'tally-follower': 'Each pair whose left value is key adds one to the tally of its right value. The tally maps each follower to how many times it appeared. The follower with the largest tally is the answer.',
  'running-leader': 'The leader does not have to wait for the end of the scan. After each update, compare the updated tally with the best tally so far. If it is strictly larger, the leader and the best change.',
  'rescan-per-value': 'One simple approach fixes each candidate value and rescans the array to count how often it follows key. It is correct, but it repeats the scan for every candidate. With at most 14 values the work is small, yet it grows quickly.',
  'collect-then-count': 'Collect every follower of key into a list in one pass, then count that list in a second pass. This is correct and easy to reason about. It needs an extra list as long as the number of key occurrences.',
  'single-pass-counter': 'Count each follower as the pair is read, and update the leader in the same pass. This needs one scan and one map of tallies. It is the approach the visualization follows.',
  'chosen-strategy': 'Use one pass over the pairs with a tally map and a running leader. Each pair is read once, and a tally changes only when the left value is key. The work is O(n) time and O(n) space.',
}

// Implementation scenes draw their beats from the trace phase that performs that work.
const FRAME_PHASES = {
  'scan-pairs': ['start'],
  'count-follower': ['count'],
  'return-answer': ['done'],
}

const FALLBACK = {
  'scan-pairs': 'Every adjacent pair is checked. Pairs whose left value is not the key are skipped.',
  'count-follower': 'This input has no pair that starts with key, so no tally is updated.',
  'return-answer': 'The leader after the scan is returned.',
}

// Requirement and explanation scenes give one beat each. Implementation scenes give one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    const frames = run?.frames?.filter(frame => phases.includes(frame.kind ?? frame.phase)) ?? []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id].narration, example: edgeExamples[EDGE[scene.id].example] }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
