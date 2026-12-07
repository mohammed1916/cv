// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  emptyT: { s: 'abc', t: '' },
  noWindow: { s: 'aab', t: 'abb' },
  tLonger: { s: 'ab', t: 'abc' },
  exact: { s: 'cab', t: 'abc' },
  singleLetter: { s: 'qwq', t: 'w' },
  extraCopies: { s: 'xaaybzbq', t: 'aab' },
  caseSensitive: { s: 'aAbB', t: 'AB' },
  tie: { s: 'abxba', t: 'ab' },
}

// Expected answers for the examples above, checked by the node tests against a brute-force oracle.
export const edgeAnswers = {
  emptyT: '',
  noWindow: '',
  tLonger: '',
  exact: 'cab',
  singleLetter: 'w',
  extraCopies: 'aayb',
  caseSensitive: 'AbB',
  tie: 'ab',
}

// Edge scene -> the authored example it shows.
export const EXAMPLE_FOR_SCENE = {
  'edge-empty-t': 'emptyT',
  'edge-no-window': 'noWindow',
  'edge-t-longer': 'tLonger',
  'edge-exact': 'exact',
  'edge-single-letter': 'singleLetter',
  'edge-extra-copies': 'extraCopies',
  'edge-case-sensitive': 'caseSensitive',
  'edge-tie': 'tie',
}

// Implementation scene -> the trace phase whose frames it shows.
export const PHASE_BY_SCENE = {
  'impl-setup': 'init',
  'impl-expand': 'expand',
  'impl-best': 'best',
  'impl-shrink': 'shrink',
  'impl-done': 'done',
}

export const SCENE_TEXT = {
  'input-output': 'The input is one string s to search and one string t that lists the letters we need, counted with multiplicity. The output is a contiguous slice of s that contains those letters, or an empty string when no slice does.',
  'expected-answer': 'The answer is the shortest slice of s that satisfies every count in t. When no slice qualifies, the answer is an empty string. The picture outlines the answer inside s.',
  'rule-cover-counts': 'A slice covers t when, for every letter, it holds at least as many copies as t has. Other letters inside the slice are allowed. Among all covering slices, the shortest one is the answer.',
  'edge-empty-t': 'With an empty t there is nothing to cover. The code returns an empty string at its first check. This is a defined answer, not an error.',
  'edge-no-window': 'Here s has only one b, but t needs two. No slice can hold two copies of b, so the scan reaches the end and returns an empty string.',
  'edge-t-longer': 'When t is longer than s, no slice of s can hold every copy. The scan still runs, but the requirements are never all met. The answer is an empty string.',
  'edge-exact': 'When s is a rearrangement of t with nothing extra, the only covering slice is the whole string. Removing any letter would lose a required copy. The answer is all of s.',
  'edge-single-letter': 'When t is one letter, the answer is that letter alone as soon as it appears in s. A slice of length one cannot be beaten. The window shrinks to it right away.',
  'edge-extra-copies': 'Extra copies of a letter do not change what t needs. Once a window covers t, the code keeps shrinking while coverage holds. It drops the surplus and stops at the first letter that is truly required.',
  'edge-case-sensitive': 'Upper and lower case letters are different characters. A lower case b does not satisfy a need for an upper case B. The window must hold the exact letters of t.',
  'edge-tie': 'Two different slices can have the same shortest length. The code replaces the best window only when a new one is strictly shorter. So the shortest slice that ends first is the one returned.',
  'req-need-counts': 'Only the counts in t matter. Each distinct letter has a need, which is how many copies of it a window must contain. Letters that t does not mention never block a window.',
  'req-all-copies': 'A window covers t only when every letter reaches its full count. Having the right letters with too few copies is not enough. The window becomes valid only when the last missing copy arrives.',
  'req-contiguous': 'The window is a continuous run of positions in s. Letters cannot be skipped inside it. So the answer is always a slice that two moving ends can describe.',
  'brute-force-substrings': 'One approach checks every start and end pair and counts the letters in each slice. It is correct because it looks at every candidate. The number of slices grows with the square of the length of s, and each check costs more work again.',
  'grow-from-each-start': 'Another approach fixes a start and grows the slice rightward until it covers t. The first covering end is the shortest slice for that start. Each start repeats much of the same counting, so the work is still about quadratic.',
  'sliding-window': 'The third approach keeps one window with a left end and a right end. The right end grows until the window covers t, and the left end shrinks while it still does. Each position enters and leaves the window at most once.',
  'chosen-strategy': 'The sliding window is chosen because each index is added once and removed at most once. A counter of met requirements tells in one step whether the window covers t. The extra memory is the letter counts.',
}

const IMPLEMENTATION_TEXT = {
  'impl-setup': 'Before scanning, the code counts the letters of t and records how many distinct letters must be met.',
  'impl-expand': 'The right end moves one step and the new letter raises its count in the window.',
  'impl-best': 'Every requirement is met, so the window is compared with the best window so far.',
  'impl-shrink': 'The left end moves one step and removes a letter from the window.',
  'impl-done': 'The scan has finished, so the stored best window is returned.',
}

// One beat per real trace frame for the implementation scenes; one text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_BY_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
    return [{ title: scene.title, narration: `This step does not run for the current input, so it is skipped. The next scene continues the same trace.` }]
  }
  return [{ title: scene.title, narration: SCENE_TEXT[scene.id] ?? scene.title }]
}
