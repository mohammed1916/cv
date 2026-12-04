// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from a problem statement.
export const edgeExamples = {
  twoZeros: 1001,
  threeZeros: 1000,
  oneZero: 1203,
  repeated: 4441,
  allEqual: 2222,
  noZero: 1234,
}

// Implementation scenes map to trace phases (see buildTrace in algorithm.js).
const PHASE_SCENES = {
  'sort-digits': 'sort',
  'deal-digits': 'assign',
  'return-sum': 'done',
}

// Edge-case scenes: each one names the authored example it discusses (when it uses one) and its narration.
const EDGE = {
  'edge-two-zeros': { example: 'twoZeros', text: 'Two zeros sort to the front. Each number then starts with a zero, which is allowed, so the zeros cost nothing in the sum.' },
  'edge-three-zeros': { example: 'threeZeros', text: 'Three zeros leave one non-zero digit. One number is a single digit, and the other number carries the whole value of the remaining digit.' },
  'edge-one-zero': { example: 'oneZero', text: 'A single zero is the smallest digit, so it becomes a tens digit. The other tens digit is the next smallest digit.' },
  'edge-repeated-digits': { example: 'repeated', text: 'Repeated digits still fill four positions. Each copy is dealt into a place, so the same digit can appear in both numbers.' },
  'edge-all-equal': { example: 'allEqual', text: 'When every digit is equal, every split gives the same two numbers. The sum is the same no matter how the digits are dealt.' },
  'edge-no-zero': { example: 'noZero', text: 'Without zeros, the two smallest digits still become the tens digits. Nothing special happens, the same rule applies.' },
  'edge-largest-digits': { text: 'The largest four digits are all nines. Every split gives two 99-type numbers, so the rule still holds at the top of the range.' },
  'edge-leading-zero-result': { example: 'twoZeros', text: 'A number such as 01 is just 1. Leading zeros shrink nothing, they only mean the tens place is empty, so the sum still counts correctly.' },
}

const TEXT = {
  'input-output': 'The input is a four-digit number from 1000 to 9999. The output is the smallest possible sum of two new numbers that together use each of its four digits exactly once.',
  'expected-answer': 'The answer is a single number: the smallest total of the two new numbers. It depends only on the multiset of digits, not on their original order.',
  'digit-rule': 'Each of the four digits goes into one of two numbers, and each number has two digits. A digit in a tens place adds ten times its value, so the placement of each digit matters.',
  'tens-matter-most': 'A digit in a tens place is worth ten times more than a digit in a units place. To keep the sum small, the smallest digits should take the tens places.',
  'sort-first': 'Sorting the four digits puts the candidates in order. Once sorted, the two smallest digits are obvious and can be placed first.',
  'deal-alternately': 'Dealing the sorted digits alternately gives each number one tens digit and one units digit. The two smallest digits land in the tens places.',
  'try-every-split': 'Trying every way to split the four digits is correct but unnecessary here. There are only a few arrangements, but the sorted rule finds the best one directly.',
  'greedy-by-position': 'Filling place values greedily means taking the smallest remaining digit for each tens place first. It reaches the same answer as the sorted rule.',
  'sort-and-interleave': 'Sort the digits, then deal them alternately. Four digits need one sort and one pass, so the work is constant.',
  'chosen-strategy': 'Sort the four digits, put the 1st and 3rd into the first number, and the 2nd and 4th into the second. Then add the two numbers.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    const steps = (run?.frames ?? []).filter(frame => frame.phase === phase || frame.kind === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `This phase has no trace frame for the current input. ${scene.title}.` }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id].text }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
