// Pure narration and example data for the guided story. No JSX here.
// Implementation scenes read the trace frames for one phase each; every other scene has one authored beat.

export const edgeExamples = {
  'edge-min-budget': { n: 4, k: 4 },
  'edge-max-budget': { n: 3, k: 78 },
  'edge-single-position': { n: 1, k: 14 },
  'edge-near-minimum': { n: 5, k: 6 },
  'edge-cap': { n: 3, k: 60 },
}

const IMPLEMENTATION_PHASE = {
  'impl-start': 'start',
  'impl-place': 'place',
  'impl-done': 'done',
}

const TEXT = {
  'problem-input-output': 'The input is a length n and a target sum k. The output is a string of exactly n lowercase letters whose letter values add up to k. A letter is worth its place in the alphabet, so a is 1 and z is 26.',
  'problem-goal': 'Many strings can reach the sum k, and we want the one that comes first in dictionary order. Dictionary order compares the first letter, then the second, and so on. That makes the early positions the most important ones.',
  'req-letter-range': 'Every position must hold a letter, and its value is between 1 and 26. A position can never be worth 0, so each one needs at least 1. No single position can be worth more than 26.',
  'req-exact-sum': 'The values of all n letters must add up to exactly k. Each choice uses up part of the budget, so an early choice changes what is left for the later positions. Every unit of budget has to land somewhere.',
  'req-lexicographic': 'A smaller letter at an earlier position beats any change made later in the string. So the first letters should stay as small as possible. Extra value should go to the last letters, where it changes the answer the least.',
  'edge-min-budget': 'When k equals n, every position can only take value 1. The answer is all a letters, and no budget is left over. This is the tightest case, where the total sits at its floor.',
  'edge-max-budget': 'When k equals 26 times n, every position must take the cap of 26. The answer is all z letters. Nothing can go higher, so this is the other tight case.',
  'edge-single-position': 'With n equal to 1, there is one position, and it must take the whole budget k. The answer is the single letter whose value is k. The cap of 26 is the only limit here.',
  'edge-near-minimum': 'When k is just one above n, exactly one extra unit must be placed. Filling from the back puts that unit on the last position. The answer is a run of a letters ending in a single b.',
  'edge-cap': 'When the budget is large, the last letter reaches the cap of 26 and cannot take more. The leftover budget then moves to the position before it. This is why the cap check matters.',
  'intuition-budget-per-position': 'Each earlier position still needs at least one unit to stay a valid letter. So when we place position i, we must keep at least i units for the i positions before it. Only the amount above that reserve is free to spend here.',
  'intuition-back-first': 'Filling from the back lets large values land where they change the answer least. The early positions stay small, and only the tail grows. This is the core idea of the method.',
  'intuition-cap-then-carry': 'At each position we give as much as possible, capped at 26, while keeping the reserve for the positions to its left. If the cap is hit, the rest of the budget carries to the next position. The loop therefore never needs a separate carry step.',
  'alt-front-first': 'A tempting idea is to put the largest value at the front. That makes the first letter as large as possible, which is the wrong direction for dictionary order. The result is not the lexicographically smallest string.',
  'alt-even-split': 'Another idea spreads the budget evenly across all positions. Every letter ends up medium sized, so the early letters are larger than they need to be. Even spreading loses to filling from the back.',
  'alt-enumerate': 'A third approach tries strings in dictionary order and returns the first one whose letter values sum to k. It is correct, but it can examine up to 26 to the power n strings. That is too slow for large n, so we want a direct construction.',
  'select-back-fill': 'We choose the back-to-front greedy fill. It makes one pass, places one letter per position, and keeps the remaining budget feasible at every step. The following scenes show this choice in action.',
}

const SENTENCES_BY_PHASE = {
  start: 'The loop will now fill positions from the last one back to the first.',
  place: 'That value is subtracted from the budget before the next position to the left is handled.',
  done: 'Reading the letters from left to right gives the smallest string that sums to k.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const phase = IMPLEMENTATION_PHASE[scene.id];
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase);
    return frames.map(step => ({
      title: scene.title,
      narration: `${step.message} ${SENTENCES_BY_PHASE[phase]}`,
      step,
    }));
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
