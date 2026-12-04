// Pure narration for the guided story. Implementation beats come from the same trace frames that drive the walkthrough.

// Authored edge inputs. Each one is a scene: its answer is checked against the solver in the tests.
export const EDGE_EXAMPLES = {
  'edge-already-balanced': { label: 'Already balanced', s: 'aaabbb', answer: 0 },
  'edge-all-b': { label: 'Only b characters', s: 'bbbb', answer: 0 },
  'edge-late-a': { label: 'One a after many b characters', s: 'bbbbba', answer: 1 },
  'edge-leading-b': { label: 'A b before the only a', s: 'ba', answer: 1 },
  'edge-alternating': { label: 'Alternating letters', s: 'abab', answer: 1 },
  'edge-single-letter': { label: 'A single letter', s: 'a', answer: 0 },
}

export const EDGE_EXAMPLE_INPUTS = Object.values(EDGE_EXAMPLES).map(({ s }) => ({ s }))

const PHASE_SCENES = {
  'phase-start': 'start',
  'phase-inspect': 'inspect',
  'phase-update': 'update',
  'phase-done': 'done',
}

const TEXT = {
  'input-output': 'The input is one string s of a and b characters, at most 60 long. The output is the fewest characters to delete so that every a comes before every b. Deleting leaves the survivors in their original order, so the only question is which letters to remove.',
  'expected-order': 'A balanced string is a run of a characters followed by a run of b characters. Any b that appears before an a is a conflict, and each conflict needs one of the two letters removed. The goal is the fewest removals that clear every conflict.',
  'rule-goal': 'In the final string, once a b appears no a may follow it. Only the boundary between the two runs matters, so everything left of it is a and everything right of it is b.',
  'rule-delete-only': 'You may only delete characters; you may not swap, move or insert them. The survivors keep their original left-to-right order, which is why each choice depends on what came before it.',
  'intuition-b-count': 'Read the string from left to right and count the b characters seen so far. A later a would conflict with every one of those b characters, so the count is the cost of deleting them all.',
  'intuition-cheaper-fix': 'When an a arrives after some b characters, there are two fixes. Delete this a on top of the cheapest cost so far, or delete every earlier b, which leaves an all-a prefix that costs only the count. Whichever is cheaper becomes the new best cost.',
  'intuition-keep-best': 'Keep one running number: the cheapest cost for the prefix read so far. After every character this number is the best achievable, so its value after the last character is the answer, and no table is needed.',
  'alt-brute-force': 'Try every subset of characters to delete and check whether the rest has a b before an a. That check is correct, but there are 2 to the power n subsets for n characters, which explodes at the limit of 60.',
  'alt-split-point': 'Choose a split point k: delete every b to the left of k and every a from k onward, which always leaves a valid string. Prefix counts of b and suffix counts of a give each split\'s cost in O(n) time, at the price of extra arrays.',
  'alt-two-state': 'Give the scan two states: every kept character so far is a, or the string has moved into its b part. Keeping the cheapest cost in each state is a valid dynamic program, but it stores two numbers where one scan can manage with a count and a minimum.',
  'selection-chosen': 'Use the single running scan with one minimum and one count of b characters, which gives O(n) time and O(1) space. It matches the split-point answer without storing arrays, and each character is handled in one step.',
}

const EDGE_TEXT = {
  'edge-already-balanced': 'The input aaabbb has no b before any a, so there is no conflict. The answer is 0, and the scan confirms it because each a sees zero earlier b characters, so its cheaper fix costs nothing.',
  'edge-all-b': 'The input bbbb has no a at all, so nothing conflicts. The answer is 0, and the count of earlier b characters simply grows to four without any deletion.',
  'edge-late-a': 'The input bbbbba has one a after five b characters. Deleting that a costs 1, while deleting all five b characters costs 5, so the scan keeps the cheaper fix. The answer is 1.',
  'edge-leading-b': 'The input ba has a b before the only a, so the pair conflicts. Deleting the a costs 1, and deleting the earlier b also costs 1, so either choice gives the answer 1.',
  'edge-alternating': 'The input abab has a b between the two a characters. The first a costs nothing, and the second a costs 1 to delete, the same as deleting the earlier b, so the answer is 1.',
  'edge-single-letter': 'The input a is a single character with no b before it. The answer is 0, and the string is already balanced with nothing to delete.',
}

// Each implementation beat explains one frame of that phase, reading values from the frame's snapshot.
function frameNarration(frame, s) {
  const snap = frame.snapshot
  if (frame.phase === 'start') {
    return 'Begin before reading any character. Deleted is 0 and no b has been counted, so the cost of the empty prefix is zero.'
  }
  if (frame.phase === 'inspect') {
    const detail = snap.char === 'b'
      ? 'A b is kept for now and only adds to the count of earlier b characters.'
      : 'An a after earlier b characters is a conflict, so the next step weighs its two fixes.'
    return `Read ${snap.char} at position ${snap.index} of ${s.length}. ${detail} Earlier b characters before this step: ${snap.bCount}.`
  }
  if (frame.phase === 'update') {
    const lead = snap.char === 'b'
      ? 'A b raises the count of earlier b characters.'
      : 'The two fixes for this a are compared, and the cheaper one is kept.'
    return `${lead} ${frame.message}`
  }
  return `The scan has read every character, so the running cost is the cheapest for the whole string. ${frame.message}`
}

export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  if (!id) return []
  if (PHASE_SCENES[id]) {
    if (!run?.frames) return []
    const phase = PHASE_SCENES[id]
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: frameNarration(frame, run.input.s), step: frame }))
  }
  if (EDGE_EXAMPLES[id]) {
    return [{ title: scene.title, narration: EDGE_TEXT[id] }]
  }
  if (TEXT[id]) {
    return [{ title: scene.title, narration: TEXT[id] }]
  }
  return []
}
