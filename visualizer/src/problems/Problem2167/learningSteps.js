// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs. None of these is copied from a problem statement.
export const edgeExamples = {
  allLegal: '0000',
  allIllegal: '111',
  singleIllegal: '1',
  isolatedInterior: '010',
  bothEnds: '1001',
  adjacentPair: '0110',
}

const FRAME_KINDS = {
  setup: ['start'],
  prefix: ['prefix'],
  suffix: ['suffix'],
  split: ['split'],
  result: ['done'],
}

const TEXT = {
  'input-output': 'The input is a string of 0 and 1 characters, one character per car. A 1 marks a car with illegal goods, and a 0 marks a clean car. The answer is the minimum total time to remove every illegal car.',
  'expected-answer': 'Each illegal car must leave the train. The answer is the smallest total time over all valid ways to remove them, so it depends on where the illegal cars sit.',
  'cost-rule': 'A car can leave from the left end or the right end at cost 1 per car removed from that end. A car taken from the middle costs 2. Removing a whole prefix or suffix also removes the clean cars inside it, and those cost 1 each too.',
  'edge-all-legal': 'If no car is illegal, nothing has to leave. The answer is 0.',
  'edge-all-illegal': 'When every car is illegal, a whole prefix removal costs one per car, which is no more than removing each car alone at cost 2. The answer here is the length of the train.',
  'edge-single-illegal': 'One illegal car at an end is removed alone from that end at cost 1.',
  'edge-single-legal': 'A single clean car is already legal, so nothing has to be removed. The clean-only rule gives 0 again.',
  'edge-isolated-interior': 'An illegal car with clean cars on both sides cannot leave from an end without taking those clean cars too. Removing it alone costs 2, which is the cheapest choice here.',
  'edge-both-ends': 'Illegal cars at both ends can each leave from their own end at cost 1. The clean cars in between cost nothing.',
  'edge-adjacent-pair': 'Two adjacent illegal cars in the middle can be cheaper as a removed suffix. Taking the three cars from the right costs 3, which beats removing both illegal cars one at a time at cost 4.',
  'edge-illegal-run-start': 'An illegal run that starts the train is removed as a prefix, one per car. That is cheaper than removing each car alone at cost 2.',
  'left-prefix': 'Clearing the first i cars from the left costs one per car, but an illegal car in that prefix can also be removed alone at cost 2. The cheapest left cost is the better of those two choices.',
  'right-suffix': 'The same idea works from the right. The cheapest cost to clear cars i to the end is built from the car at i and the cheaper suffix after it.',
  'split-point': 'Any valid plan removes a prefix from the left and a suffix from the right, with the middle cars removed one by one. Trying every split point finds the best combination.',
  'one-by-one': 'Removing every illegal car individually always works. It costs 2 per illegal car, so it is not always the cheapest plan.',
  'try-every-window': 'Trying every pair of cut points checks each plan directly. It is correct, but each pair needs its own cost sum, so the work grows quickly with the length.',
  'prefix-suffix-tables': 'Two tables store the cheapest left cost and the cheapest right cost for every split. Filling each table once and then comparing splits avoids repeated work.',
  'chosen-strategy': 'Build the left table pre and the right table suf in one pass each. Then take the smallest pre[i] + suf[i] over all splits i.',
}

// One beat per trace frame for the implementation scenes; a text beat when no frame matches.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    const frames = run?.frames?.filter(frame => kinds.includes(frame.kind ?? frame.phase)) ?? []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
