// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  noSeats: 'PPPP',
  oneSeat: 'S',
  oddSeats: 'SSPS',
  twoSeats: 'PSSP',
  adjacentPair: 'SSPSPSSS',
  plantsBetween: 'SPSPPSPS',
}

const FRAME_PHASES = {
  'find-seats': ['seats'],
  'divider-gap': ['gap'],
  'return-result': ['done'],
}

const PHASE_NARRATION = {
  seats: 'Scan the corridor from left to right and record the position of each seat.',
  gap: 'For each boundary between two pairs, the divider places are the distance between those two seats. The running product is multiplied by that count.',
  done: 'The running product is the answer. It is 0 when the seat count is zero or odd.',
}

const TEXT = {
  'input-output': 'The input is a string made of S for a seat and P for a plant, from 1 to 40 letters long. The output is one number: how many ways dividers can be placed. Each letter is one cell of the corridor.',
  'expected-answer': 'For the current corridor, the answer is the number in the result. A corridor with no valid division gives 0. The rest of the story shows how that number is built.',
  'section-rule': 'Dividers split the corridor into sections, and every section must hold exactly two seats. Plants can sit anywhere without changing the seat count. The question is where each divider may go while keeping that rule.',
  'seat-pairs': 'Seats are grouped into consecutive pairs: first with second, third with fourth, and so on. Each pair forms one section. An odd number of seats cannot be grouped this way, so the answer is 0.',
  'gap-choices': 'Between the second seat of one pair and the first seat of the next pair, a divider may go in any place that holds only plants. The number of places equals the distance between those two seats. Choosing a place in one gap does not limit the choices in another gap.',
  'product-of-gaps': 'Independent choices multiply: a gap with 3 places and another with 2 places give 3 times 2 combined placements. So the answer is the product of all gap counts. With no seats or an odd number of seats, there is no valid product.',
  'try-every-divider': 'One approach tries every subset of divider positions and checks each one. It is correct, but the number of subsets doubles with each added position. That is far too slow for a long corridor.',
  'running-state': 'Another approach scans left to right and keeps the ways counted so far, plus how many seats the current section holds. Each letter updates that small state. It is linear, but it needs more bookkeeping than the gap method.',
  'gap-product': 'Pairing the seats first gives the gap counts directly, and their product is the answer. One pass over the seats multiplies each gap as it appears. It is linear and keeps only one running product.',
  'chosen-strategy': 'Use the gap product: find the seats, stop with 0 if their count is zero or odd, then multiply the gap between each pair’s second seat and the next pair’s first seat. This is one pass over the string with a single running product.',
}

const EDGE = {
  'edge-no-seats': 'A corridor with only plants has no seats, so no section can hold two seats. The answer is 0. Example: PPPP gives 0.',
  'edge-single-seat': 'One seat cannot form a pair, so no section can hold exactly two seats. The answer is 0. Example: S gives 0.',
  'edge-odd-seats': 'An odd number of seats cannot be split into pairs, and every section needs two. The answer is 0. Example: SSPS has three seats and gives 0.',
  'edge-two-seats': 'With exactly two seats there is one section, and no divider is needed inside it. Plants on either side sit outside that section. Example: PSSP gives 1.',
  'edge-adjacent-seats': 'Two seats next to each other still form a pair, and no divider can go between them. Only the gaps between different pairs give choices. Example: SSPSPSSS gives 2, from a gap of 2 places and a gap of 1 place.',
  'edge-plants-between': 'Plants between two pairs create several places where a divider could go, and each place is a valid choice. The gap count is the distance between the two seats. Example: SPSPPSPS has a gap of 3 places, so the answer is 3.',
  'edge-one-place-gap': 'A gap with a single place forces one divider position, so it multiplies the total by 1. It does not change the count. In SSPSPSSS the last gap has exactly one place.',
  'edge-invalid-length': 'The visualizer accepts 1 to 40 letters, each S or P. Any other length or letter is rejected before the trace runs. The problem allows longer corridors, but this view keeps the trace readable.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    const steps = run ? run.frames.filter(frame => phases.includes(frame.phase)) : []
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: `${PHASE_NARRATION[step.phase]} ${step.message}`,
        step,
      }))
    }
    if (scene.id === 'divider-gap') {
      return [{ title: scene.title, narration: 'This corridor has exactly one pair, so there is no gap between pairs to multiply. The running product stays at its starting value of 1 for a valid corridor.' }]
    }
    return [{ title: scene.title, narration: scene.title }]
  }
  const narration = EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration }]
}
