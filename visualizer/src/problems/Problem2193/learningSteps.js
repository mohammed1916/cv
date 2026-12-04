// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching examples for the edge-case scenes. None of these is copied from a problem statement.
// Each input can be rearranged into a palindrome, and each answer was checked by an exhaustive swap search.
export const edgeExamples = {
  palindrome: 'abba',
  repeatedLetter: 'zzzz',
  oddAtBoundary: 'abb',
  oddTravels: 'cabba',
  adjacentPair: 'xxyy',
  oneSwapMatch: 'aab',
}

// Implementation scenes draw from trace frames by phase. Each scene shows one phase of the trace.
const FRAME_PHASES = {
  'set-ends': ['start'],
  'bring-match': ['match'],
  'odd-to-middle': ['odd'],
  'result': ['done'],
}

const PHASE_WHY = {
  start: 'The two pointers begin at the outer letters, because the outermost pair must match before anything inside it can.',
  match: 'Moving the matching letter to the right end costs one adjacent swap per step it travels.',
  odd: 'A letter with no partner cannot sit at an outer position in a palindrome, so it must travel to the middle.',
  done: 'Every pair is settled, so the running total is the minimum number of swaps.',
}

const TEXT = {
  'input-output': 'The input is a string of lowercase letters that can be rearranged into a palindrome. The output is the fewest adjacent swaps that turn the string into a palindrome. This visualization caps the string at 12 letters.',
  'expected-answer': 'The answer is a count of swaps, not a rearranged string. For the current input it is the total the trace reaches at its final step.',
  'palindrome-rule': 'A palindrome reads the same forward and backward. Each letter at position i must equal the letter at position n - 1 - i, so the letters must pair up around the centre. Only one letter may be left without a partner, and it sits in the middle.',
  'edge-single-letter': 'A single letter is already a palindrome, so no swap is needed. The two pointers start on the same position and the loop never runs.',
  'edge-palindrome': 'An input that already reads the same both ways needs no swaps. Every outer pair matches on the first check, so the running total stays at zero.',
  'edge-repeated-letter': 'When every letter is the same, every pair matches at once. The answer is zero, and no swap ever changes the string.',
  'edge-odd-at-boundary': 'Here the left letter has no partner on the right, so it is the odd letter. It moves one step toward the middle, which costs one swap for this length.',
  'edge-odd-travels': 'The first letter has no partner, so it must travel to the middle. The remaining letters then pair up with no extra cost.',
  'edge-adjacent-pair': 'Two equal letters that sit next to each other on the left still have to cross the other pair. Each step of that crossing is one swap.',
  'edge-one-swap-match': 'The right-hand match is one step from the right end. Bringing it there takes a single swap, and the inner pair is then settled.',
  'edge-letter-limit': 'The visualization rejects strings longer than 12 letters, so the trace stays small enough to draw. Inputs outside the lowercase-letter rule are rejected too.',
  'outside-in': 'Working from the outside in fixes the outermost pair first. Each later pair sits inside a shorter string, so the same rule applies again.',
  'match-from-right': 'Searching from the right for the letter that matches the left letter finds the partner. Moving that partner to the right end costs one swap for each position it crosses.',
  'odd-letter-middle': 'If no partner exists, the letter is the odd one and must head to the middle. Its cost is the distance from its position to the centre.',
  'exhaustive-search': 'Trying every sequence of adjacent swaps and keeping the shortest one that forms a palindrome is correct. The number of arrangements grows quickly, so it is only useful as a check on tiny inputs.',
  'target-palindrome': 'Choosing one target palindrome and counting the swaps to reach it is also correct. The cost depends on which target is chosen, so the search has to try many targets.',
  'pair-by-letter-order': 'Pairing the k-th occurrence of each letter from the left with the k-th from the right is quick to state. The visual does not use it, because the greedy rule below is the one this visualization proves step by step.',
  'chosen-strategy': 'Pair the outside letters first, bring each match to the right end, and count the swaps. The odd letter, if there is one, goes to the middle at its own cost.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_WHY[step.phase] ?? ''}`.trim(), step }))
    return [{ title: scene.title, narration: scene.id === 'odd-to-middle' ? 'No letter in this input lacks a partner, so the odd-letter step does not run.' : `This input has no frame for ${scene.title.toLowerCase()}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
