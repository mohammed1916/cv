// Scene-to-frame mapping for the guided story of problem 2111. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. Each has its answer (the fewest changed values) so scenes and tests can check it.
export const edgeExamples = {
  single: { arr: [7], k: 1, answer: 0 },
  lengthEqualsK: { arr: [5, 1, 4], k: 3, answer: 0 },
  sorted: { arr: [1, 2, 3, 4], k: 2, answer: 0 },
  equal: { arr: [2, 2, 2, 2], k: 2, answer: 0 },
  descending: { arr: [6, 5, 4, 3, 2, 1], k: 1, answer: 5 },
  twoClasses: { arr: [4, 3, 2, 1], k: 2, answer: 2 },
}

// Edge-case scene id -> the authored example it teaches with.
export const edgeScenes = {
  'edge-single-element': 'single',
  'edge-k-equals-length': 'lengthEqualsK',
  'edge-already-sorted': 'sorted',
  'edge-equal-values': 'equal',
  'edge-descending-one-chain': 'descending',
  'edge-one-kept-per-class': 'twoClasses',
  'edge-any-value-allowed': 'descending',
  'edge-ties-stay': 'equal',
}

// Implementation scene id -> trace phase whose frames it narrates.
export const implementationScenes = {
  'implement-class': 'class',
  'implement-search': 'search',
  'implement-place': 'place',
  'implement-done': 'done',
}

const PHASE_TEXT = {
  class: 'Positions that share a remainder modulo k form one chain that must be nondecreasing. This pass starts a new chain with its first position.',
  search: 'Each value looks for its slot among the tails with a binary search. A tail is the smallest last value of a kept chain of each length.',
  place: 'The value either extends the kept chain or replaces the tail at its slot, which keeps future choices open. The number of tails is how many values in this chain can stay.',
  done: 'Each chain keeps its longest nondecreasing run and changes the rest. The total of those changes is the answer.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with an array arr and a number k. The output is one number: the fewest array values that must change so that every k-spaced pair is in order. Values can be changed to any integer.',
  'expected-answer': 'For the current input, the answer is the number of changes in the walkthrough. Each chain contributes its size minus its kept values, so the answer is never negative.',
  'change-rule': 'Positions i and i + k form a pair that must be nondecreasing, so the positions with the same remainder modulo k form one chain. Chains do not constrain each other, so each one is solved on its own.',
  'split-by-class': 'Work on each remainder class separately. Changing one class never affects the order of another.',
  'keep-chain': 'Inside one class, keep the longest run that is already nondecreasing. Every other value in the class is changed once.',
  'tails-search': 'Keep, for each chain length, the smallest value that can end such a chain. Smaller tails leave more room for later values.',
  'brute-force-changes': 'Trying every set of changes is correct but grows exponentially with the array length. It is far too slow for the full input range.',
  'quadratic-chain': 'Computing the longest nondecreasing run with a table of pairs is correct and takes about the square of the chain length. It is simpler but slower than needed.',
  'tails-binary-search': 'Keeping the tails sorted lets each value find its slot with a binary search. Each chain then costs about its length times the logarithm of its length.',
  'chosen-strategy': 'Split by remainder, then run the tails search on each class. Count the values that cannot stay and add them up.',
}

// The mapping is pure: any run that carries frames can be narrated, and the text covers the other scenes.
export function getLearningSteps({ scene, run }) {
  const phase = implementationScenes[scene.id]
  if (phase) {
    const steps = run?.frames?.filter(frame => (frame.kind ?? frame.phase) === phase) ?? []
    if (steps.length) {
      return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[phase]} ${step.message}`, step }))
    }
    return [{ title: scene.title, narration: PHASE_TEXT[phase] }]
  }
  const example = edgeScenes[scene.id]
  if (example) {
    const input = edgeExamples[example]
    return [{ title: scene.title, narration: `${edgeText(scene.id, input)}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

function edgeText(id, input) {
  const base = {
    'edge-single-element': 'One value forms one chain and nothing can break its order. The answer is zero.',
    'edge-k-equals-length': 'When k equals the length, every chain holds one position, so no value needs a change.',
    'edge-already-sorted': 'Each chain is already nondecreasing, so no value needs a change.',
    'edge-equal-values': 'Equal values extend a nondecreasing chain, so every chain keeps all of its values.',
    'edge-descending-one-chain': 'With k equal to 1, the whole array is one chain. A strictly descending chain keeps only one value.',
    'edge-one-kept-per-class': 'Each chain keeps one of its two values and changes the other, so the total is two.',
    'edge-any-value-allowed': 'The example is strictly descending, so only one value can stay and the rest change.',
    'edge-ties-stay': 'Equal values form one chain that needs no changes.',
  }[id]
  return `${base} For this example, ${input.arr.length - input.answer} values stay and ${input.answer} change.`
}
