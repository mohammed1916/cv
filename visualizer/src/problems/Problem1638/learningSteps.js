// Pure narration and example data for the guided story. No JSX here: the React scenes live in LearningScenes.jsx.

// Authored edge inputs. Each one exercises a single edge scene; none is copied from a problem statement.
export const edgeExamples = [
  { scene: 'edge-equal-strings', label: 'Equal strings', input: '{"s":"pqq","t":"pqq"}' },
  { scene: 'edge-single-letters', label: 'Single letters', input: '{"s":"g","t":"h"}' },
  { scene: 'edge-all-letters-differ', label: 'Disjoint letters', input: '{"s":"jk","t":"lm"}' },
  { scene: 'edge-unequal-lengths', label: 'Unequal lengths', input: '{"s":"zzy","t":"zz"}' },
  { scene: 'edge-stop-after-two', label: 'Early stop', input: '{"s":"xaby","t":"axbz"}' },
]

// Implementation scenes map to the trace phase whose frames they narrate.
export const IMPLEMENTATION_PHASE = {
  'build-start': 'start',
  'build-pair': 'pair',
  'build-extend': 'extend',
  'build-done': 'done',
}

const requirementText = {
  'req-same-length': () => 'A counted pair is one substring of s and one substring of t with the same length. The two substrings may start at different positions. Substrings of different lengths are never compared.',
  'req-one-mismatch': () => 'Inside a counted pair, exactly one position must hold different letters. Positions that match are fine and cost nothing. A pair with zero differences is not counted.',
  'req-count-positions': () => 'The answer counts choices of (start in s, start in t, length), not distinct substring values. Two different starts that spell the same letters still count separately. The result is a single total over all those choices.',
  'edge-equal-strings': run => `When s and t are equal, the aligned pairs match everywhere and contribute nothing. Other start pairs can still differ in exactly one spot. Here s and t are both "${run.input.s}" and "${run.input.t}" in the same order.`,
  'edge-single-letters': run => `A length-one pair has one position, so it counts exactly when its two letters differ. Here the letters are "${run.input.s}" and "${run.input.t}". Equal single letters give zero mismatches and are skipped.`,
  'edge-all-letters-differ': () => 'When no letter of s matches the letter at the same offset in t, every single-letter pair counts on its own. Any longer pair has at least two mismatches, so it is never counted. The total comes from single letters alone.',
  'edge-unequal-lengths': run => `s and t may have different lengths, here ${run.input.s.length} and ${run.input.t.length}. Start positions run over each string separately, and a pair stops when the shorter string runs out. Lengths are limited by whichever string ends first.`,
  'edge-stop-after-two': () => 'Once a pair already has two mismatches, every longer pair from the same starts keeps at least those two. So none of them can count. The inner loop breaks at that point, which keeps the work bounded.',
  'intuition-start-pairs': () => 'Fix one start in s and one start in t. Those two starts define a family of substring pairs, one for each length. The problem reduces to scanning that family once.',
  'intuition-grow': () => 'Grow both substrings one character at a time. Keep a running count of mismatches for the current pair. Each growth step either leaves the count alone or adds one to it.',
  'intuition-cutoff': () => 'Mismatches never decrease as the substrings grow. So once the count passes one, no longer pair from the same starts can count. That is the point to stop.',
  'alt-recount': () => 'Recount from scratch: for each start pair and each length, compare every character. This is simple to write. It repeats work already done for shorter lengths, so it is much slower on long strings.',
  'alt-grow-to-end': () => 'Grow every pair to the end of the shorter string with no cutoff. The mismatch count stays correct. It still keeps scanning after two mismatches, which can never lead to a count.',
  'alt-grow-cutoff': () => 'Grow each start pair once, track the running mismatch count, and break at two. This reuses the work for shorter lengths and skips dead tails. It is the approach this visualizer runs.',
  'chosen-grow-with-cutoff': () => 'Use grow-with-cutoff. For each start pair, extend while there are at most one mismatch, add one to the count when exactly one appears, and break when a second appears. Each start pair is handled in a single pass.',
  'input-output': run => `The input is two strings s and t of lowercase letters. Here s has ${run.input.s.length} letters and t has ${run.input.t.length}. The output is one number: how many choices of starts and length give substrings that differ in exactly one position.`,
  'expected-count': run => `For this input the expected answer is ${run.result}. It is the sum, over every start pair and length, of the pairs with exactly one mismatch. A result of zero means no such pair exists.`,
}

export const SCENE_IDS = [
  'input-output', 'expected-count',
  'req-same-length', 'req-one-mismatch', 'req-count-positions', 'edge-equal-strings', 'edge-single-letters',
  'edge-all-letters-differ', 'edge-unequal-lengths', 'edge-stop-after-two',
  'intuition-start-pairs', 'intuition-grow', 'intuition-cutoff',
  'alt-recount', 'alt-grow-to-end', 'alt-grow-cutoff',
  'chosen-grow-with-cutoff',
  'build-start', 'build-pair', 'build-extend', 'build-done',
]

function implementationNarration(frame, run) {
  const { s, t } = run.input
  switch (frame.phase) {
    case 'start':
      return `The solver starts with count = 0 and no pair chosen. Nothing in "${s}" or "${t}" has been compared yet. The answer grows only when a pair with exactly one mismatch is found.`
    case 'pair':
      return `Start at i = ${frame.i} in s and j = ${frame.j} in t. The two substrings begin here and will grow together, one character at a time. Their mismatch count starts at zero for this pair.`
    case 'extend':
      if (frame.activeLine === 7) return `Length ${frame.len} has exactly one mismatch, so this pair is counted. The running count becomes ${frame.snapshot.count}. The loop keeps extending, because a longer pair might still have one mismatch.`
      return `Length ${frame.len} now has ${frame.diffs} mismatches, which is more than one. Mismatches never decrease as the substrings grow. The inner loop breaks, so no longer length from this start pair is checked.`
    case 'done':
      return `Every start pair has been scanned. The total number of one-mismatch pairs is ${frame.result}. That total is the answer.`
    default:
      return frame.message ?? ''
  }
}

export function getLearningSteps({ scene, run }) {
  if (!run || !scene) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: implementationNarration(frame, run), step: frame }))
  }
  const narrate = requirementText[scene.id]
  if (!narrate) return []
  return [{ title: scene.title, narration: narrate(run) }]
}
