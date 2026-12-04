// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching examples for the edge-case scenes. Each is our own sample data, not a problem statement example.
export const edgeExamples = {
  equalAttack: [[7, 2], [7, 9]],
  equalDefense: [[8, 5], [4, 5]],
  noDominator: [[100000, 1], [1, 100000]],
  tiedGroup: [[10, 2], [10, 6], [4, 3]],
  identical: [[3, 3], [3, 3]],
  twoCharacters: [[9, 9], [2, 1]],
}

// Reference count of weak characters, used to check that each example gives the answer its scene states.
export function countWeak(props) {
  return props.filter(([a, d]) => props.some(([x, y]) => x > a && y > d)).length
}

// Frame phases that belong to each implementation scene. Ids match the trace phases in algorithm.js.
const IMPLEMENTATION_PHASES = ['start', 'group', 'update', 'done']

const TEXT = {
  'input-output': 'The input is a list of characters, each given as an attack and a defense value. The output is how many characters are weak. A character is weak when another character is stronger in both attack and defense.',
  'expected-answer': 'The answer is a count, not a list. Every character is either weak or not, and each weak character adds one to the total.',
  'edge-equal-attack': 'Two characters with equal attack never beat each other on attack, so neither is weak because of the other. Only a strictly higher attack can make a character weak.',
  'edge-equal-defense': 'Equal defense does not make a character weak. The other character must have strictly higher defense as well as strictly higher attack.',
  'edge-no-dominator': 'A character with no stronger character in both stats is not weak. When every character is stronger somewhere, the count stays at zero.',
  'edge-tied-group': 'Characters with the same attack form one group. The group is compared against the best defense of stronger attacks, and the group is then merged into that best defense for lower attacks.',
  'edge-identical': 'Identical characters are equal in both stats, so neither is strictly stronger. Two identical characters never make each other weak.',
  'edge-two-characters': 'With only two characters, the stronger one can never be weak. The other one is weak only when its defense is below the stronger one.',
  'edge-largest': 'Attack and defense can each reach 100000 and are still ordinary numbers. Here one character has the largest attack and the other the largest defense, so neither is stronger in both and the count is zero.',
  'edge-limits': 'The input must have 2 to 20 characters, and every attack and defense must be a whole number from 1 to 100000. Anything else is rejected before the trace starts.',
  'sort-order': 'Sorting by attack from high to low puts every stronger character before the characters it may beat. Ties in attack are then ordered by defense from low to high.',
  'best-defense': 'While scanning, the best defense seen so far represents the strongest defense among strictly stronger attacks. A character is weak when its defense is below that value.',
  'group-ties': 'Equal attacks must not compare with each other. The scan reads a whole attack group first, then adds the group best to the running maximum.',
  'pairwise': 'Comparing every pair of characters checks the rule directly. It is correct, but the work grows with the square of the number of characters.',
  'bucket-max': 'Store the best defense for each attack value, then sweep attack values from high to low. This avoids the sort but needs room for every attack value up to 100000.',
  'sorted-scan': 'Sorting once and then scanning with a running maximum gives one pass after the sort. The total work is dominated by the sort.',
  'chosen-strategy': 'Sort by attack, then scan each attack group once while tracking the best defense of stronger attacks. This uses the sort plus one linear pass.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASES.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: `${step.message}`.trim(), step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

