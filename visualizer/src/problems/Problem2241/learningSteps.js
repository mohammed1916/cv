// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

export const DENOMS = [20, 50, 100, 200, 500]

// Authored teaching inputs. They are written for this explanation and are not copied from any problem statement.
export const edgeExamples = {
  greedyMiss: { ops: [{ op: 'deposit', counts: [3, 1, 0, 0, 0] }, { op: 'withdraw', amount: 60 }] },
  emptyAtm: { ops: [{ op: 'deposit', counts: [0, 0, 0, 0, 0] }, { op: 'withdraw', amount: 20 }] },
  failedKeeps: { ops: [{ op: 'deposit', counts: [1, 0, 0, 0, 0] }, { op: 'withdraw', amount: 40 }, { op: 'withdraw', amount: 20 }] },
  singleNote: { ops: [{ op: 'deposit', counts: [0, 0, 0, 0, 1] }, { op: 'withdraw', amount: 500 }] },
  repeatedDeposits: { ops: [{ op: 'deposit', counts: [1, 0, 0, 0, 0] }, { op: 'deposit', counts: [0, 2, 0, 0, 0] }, { op: 'withdraw', amount: 70 }] },
  exactTotal: { ops: [{ op: 'deposit', counts: [2, 0, 1, 0, 0] }, { op: 'withdraw', amount: 140 }] },
}

// The above-stock edge case reuses the single-note stock with a larger request.
export const aboveStockExample = { ops: [...edgeExamples.singleNote.ops.slice(0, 1), { op: 'withdraw', amount: 600 }] }

export function runExample(ops) {
  return buildTrace({ ops })
}

// Scene id -> trace phase for the implementation scenes.
export const PHASE_SCENES = {
  'deposit-stock': 'deposit',
  'withdraw-start': 'withdraw',
  'pick-note': 'pick',
  'hand-over': 'accept',
  'reject-attempt': 'reject',
}

const PHASE_WHY = {
  deposit: 'The stock is the running total of every deposit so far.',
  withdraw: 'A withdrawal starts with the full amount still to pay and no notes taken.',
  pick: 'Each note value is considered once, from $500 down to $20.',
  accept: 'The amount was paid exactly, so the notes can leave the stock.',
  reject: 'A remainder is left, so the request fails and the stock does not change.',
}

const NONE = {
  deposit: 'This input has no deposit call, so the stock stays empty.',
  withdraw: 'This input has no withdrawal call, so no withdrawal starts.',
  pick: 'This input has no withdrawal call, so no note is picked.',
  accept: 'No withdrawal in this input was paid in full, so no notes leave the machine.',
  reject: 'Every withdrawal in this input was paid in full, so the reject step does not run.',
}

const TEXT = {
  'input-output': 'The machine receives a list of calls. A deposit adds five note counts, one for each note value from $20 to $500. A withdraw asks for an amount and either hands over notes or returns [-1] when it cannot pay.',
  'expected-answer': 'Each call has its own answer, returned in call order. A deposit has no answer, so it shows as null. For this list, each withdraw shows the notes it handed over, or [-1] when it was refused.',
  'rule-largest-first': 'A withdrawal always starts with the largest note value. It takes as many of that note as fit the remaining amount and the stock allows. Then it moves to the next smaller value and never goes back.',
  'take-largest-first': 'Taking the largest notes first keeps the number of notes small for a given amount. The problem fixes this order, so the machine follows it even when a different mix of notes would pay the same amount.',
  'cap-by-stock': 'For each note value, the most that can be taken is the smaller of two numbers. One is the stock on hand, and the other is how many of that note still fit the amount owed. Both limits apply every time.',
  'all-or-nothing': 'A withdrawal is paid in full or not at all. The machine works out the plan on the amount still owed, and it changes the stock only when that amount reaches zero.',
  'search-combinations': 'One approach tries every combination of notes that sums to the amount and checks the stock for each one. It finds any payable mix, but the number of combinations grows quickly with the amount.',
  'reachable-amounts': 'Another approach tracks which sums the stock can form, like a coin-change table. It finds a valid mix whenever one exists, but it does not follow the largest-first order this problem requires.',
  'largest-first-pass': 'The problem asks for one fixed order: largest note first, with no backtracking. A single pass over five note values is simple and fast, and it can refuse some amounts that another mix would pay. This is the approach the machine uses.',
  'chosen-strategy': 'The machine makes one largest-first pass over the five note counts. It commits the stock change only when the amount reaches zero. This matches the problem rule, and each call does a fixed amount of work.',
}

const EDGE = {
  'edge-greedy-miss': 'The rule is greedy, so it can refuse an amount another mix would pay. Here the single $50 note is taken first, which leaves 10, and no $20 note can make 10. Three $20 notes would pay 60, but the machine never tries that, so it returns [-1].',
  'edge-empty-atm': 'An empty machine has no notes to hand over, so every withdrawal fails. A deposit of zeros adds nothing, so the stock is still empty. The withdrawal returns [-1] and nothing changes.',
  'edge-failed-keeps': 'A failed withdrawal must not remove any notes. The first call cannot finish 40 with one $20 note, so it changes nothing. The later call for 20 can still use that same note.',
  'edge-single-note': 'With one note in the stock, only that note can be handed over. A request for exactly its value returns it, and the stock is then empty.',
  'edge-amount-above-stock': 'A request larger than everything in the machine cannot be formed. The largest-first pass takes the only note and is left with a remainder. The withdrawal returns [-1] and the note stays in the machine.',
  'edge-zero-deposit': 'A deposit can list zero for every note value. Those zeros add nothing, so the stock is the same before and after the deposit. The next withdrawal sees the same notes as before.',
  'edge-repeated-deposits': 'Each deposit adds to the stock, so counts from separate calls combine. Here the $20 note and the two $50 notes come from different deposits. The $70 request uses both kinds together.',
  'edge-exact-total': 'A withdrawal succeeds when it is formed exactly. The stock here totals 140, and the request for 140 uses every note. The machine ends with no notes at all.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: NONE[phase] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
