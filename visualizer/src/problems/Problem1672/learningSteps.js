// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for teaching; none is taken from a problem statement.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes, one per edge case. Each is distinct from the page examples.
export const edgeExamples = {
  'edge-tied-totals': [[4, 6], [10], [5, 5]],
  'edge-one-customer': [[7, 2, 1]],
  'edge-one-bank': [[3], [9], [4]],
  'edge-all-zero': [[0, 0], [0]],
  'edge-big-single-balance': [[30, 0], [20, 15]],
  'edge-winner-last': [[1, 1], [2, 2], [9, 9, 9]],
  'edge-winner-first': [[50], [2, 3], [1, 1, 1]],
  'edge-many-customers': Array.from({ length: 30 }, (_, i) => [i]),
}

const LEAD = {
  'edge-tied-totals': 'Several customers can share the largest total, and the answer is that same number whichever of them it belongs to.',
  'edge-one-customer': 'With one customer there is nothing to compare, so the answer is that customer\'s own sum.',
  'edge-one-bank': 'Each customer has one account, so the total is just that balance and the largest balance wins.',
  'edge-all-zero': 'Every balance is zero, so no total ever rises above the starting best of 0.',
  'edge-big-single-balance': 'The largest single balance, 30, belongs to a customer who does not win, because the other customer\'s accounts add up to more.',
  'edge-winner-last': 'The richest customer is the last row, so the best has to be replaced at the end of the scan.',
  'edge-winner-first': 'The richest customer is the first row, so the best is set early and later totals must not replace it.',
  'edge-many-customers': 'There are thirty customers, each with one balance, so the scan runs over the whole list and keeps the largest total.',
}

const TEXT = {
  'input-output': 'The input is a list of customers, and each customer is a list of bank balances. The output is one whole number: the largest total of balances that a single customer holds. Each customer is one row, so the answer is a row sum rather than one balance.',
  'expected-answer': 'The answer is the biggest row total, where a row is one customer\'s accounts added together. Balances from different rows are never added together. The walkthrough below shows the number for the current input.',
  'row-totals': 'Each customer\'s wealth is the sum of one row. Add the balances in a row to get one number for that customer. After that, every customer is represented by a single total.',
  'compare-totals': 'A customer can only win with a complete total, so the comparison uses totals rather than individual balances. A customer with one large balance can still lose to someone whose accounts add up to more. The rule is a strict greater-than, so a tie keeps the earlier customer.',
  'running-best': 'Keep one number, the best total seen so far, and update it as each customer is read. Only the largest value is needed, so the list never has to be stored or sorted. The best starts at 0 because no balance is negative.',
  'alt-two-pass': 'Store every customer total in an array, then scan that array for its maximum. This is correct and easy to read. It uses O(m) extra space for totals that are only read once, which the running best avoids.',
  'alt-sort-totals': 'Compute every total, sort the totals from largest to smallest, and take the first one. This is correct, but the sort adds O(m log m) work that a single scan does not need. It also keeps every total when only the largest is used.',
  'alt-largest-balance': 'Taking the largest single balance looks tempting, but it ignores that wealth is the sum of a customer\'s accounts. In the edge example, a customer with 30 and 0 loses to one with 20 and 15, so this shortcut gives the wrong answer.',
  'chosen-strategy': 'Sum each customer once and keep the largest total in a single variable. The time is O(m * n) for m customers with n balances each, and the extra space is O(1). It avoids both the sort and the extra array.',
}

// Implementation scenes take one beat per trace frame with the matching phase.
const TRACE_PHASE = {
  'start-best': 'start',
  'sum-customer': 'sum',
  'compare-best': 'compare',
  'return-best': 'done',
}

const AFTER = {
  start: 'Nothing is negative, so 0 is a safe starting best.',
  sum: 'Every balance in this row is added once, and no other row is touched.',
  compare: 'The comparison is strict, so a tie keeps the earlier customer.',
  done: 'The stored best is the answer, and it is the total of the customer recorded as best.',
}

// Edge-case scenes state their own answer, so the test can check it against the trace.
export function edgeNarration(id) {
  const input = edgeExamples[id]
  const { snapshot } = buildTrace(input).frames.at(-1)
  const totals = snapshot.totals.join(', ')
  const tail = snapshot.bestIndex === null
    ? `The totals are ${totals}, so the answer stays 0.`
    : `The totals are ${totals}, and the largest is ${snapshot.best}, held by customer ${snapshot.bestIndex + 1}.`
  return [LEAD[id], tail].join(' ')
}

// One beat per trace frame for the implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    return steps.map(step => ({ title: scene.title, narration: `${step.message} ${AFTER[phase]}`, step }))
  }
  if (edgeExamples[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
