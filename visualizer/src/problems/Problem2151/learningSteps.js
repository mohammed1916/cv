// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (statement matrices: 1 good, 0 bad, 2 no statement, diagonal 2). Not copied from any statement.
export const edgeExamples = {
  noStatements: [[2, 2, 2], [2, 2, 2], [2, 2, 2]],
  mutualAccuse: [[2, 0], [0, 2]],
  isolated: [[2, 1, 2], [1, 2, 2], [2, 2, 2]],
  badIgnored: [[2, 0, 2], [1, 2, 2], [2, 2, 2]],
  allGood: [[2, 1, 1, 1, 1, 1], [1, 2, 1, 1, 1, 1], [1, 1, 2, 1, 1, 1], [1, 1, 1, 2, 1, 1], [1, 1, 1, 1, 2, 1], [1, 1, 1, 1, 1, 2]],
  allAccuse: [[2, 0, 0], [0, 2, 0], [0, 0, 2]],
}

const answerOf = statements => buildTrace({ statements }).result

// Each edge-case scene shows one authored example and narrates the answer that buildTrace gives for it.
const EDGE = {
  'edge-no-statements': { key: 'noStatements', text: 'Nobody has made a statement, so no claim can be broken. Every person can be good together. The statement rules place no limit in this case.' },
  'edge-two-people': { key: 'mutualAccuse', text: 'Two people each say the other is bad. Both cannot be good, since a good speaker would be contradicted by a good target. The largest good set has one person.' },
  'edge-isolated-person': { key: 'isolated', text: 'Person 2 made no statement and nobody made a claim about them. Adding them never breaks a claim, so they can always join the good set.' },
  'edge-bad-claim-ignored': { key: 'badIgnored', text: 'Person 1 says person 0 is good, but that claim only binds while person 1 is good. In the best set person 1 is bad, so that claim is ignored.' },
  'edge-speaker-binds': { key: 'badIgnored', text: 'Person 0 is good in the best set, so person 0 says person 1 is bad, and person 1 must indeed be bad. A good speaker’s claim is always checked.' },
  'edge-all-good-claims': { key: 'allGood', text: 'Every person says every other person is good. If the whole group is good, every claim holds, so all six people can be good together.' },
  'edge-max-size': { key: 'allGood', text: 'Six people is the largest allowed size. Trying all 64 subsets is still quick, which is why the subset approach is used.' },
  'edge-all-accuse': { key: 'allAccuse', text: 'Everyone says everyone else is bad. Any two good people would contradict each other, so only one person can be good.' },
}

// Teaching text for scenes that need no trace run.
const TEXT = {
  'input-output': 'The input is a square matrix with one row and column per person, from 2 to 6 people. Entry [i][j] is 1 when person i says j is good, 0 when person i says j is bad, and 2 when person i makes no statement about j. The output is the largest number of people who can all be good together.',
  'expected-answer': 'The answer is one count: how many people can be good at the same time. A set that breaks any statement made by one of its good members cannot be the answer. The empty set always fits, so the answer is never negative.',
  'claim-rule': 'A good person tells the truth. So each statement a good person makes must hold: a good claim needs the target to be good, and a bad claim needs the target to be bad. Statements from bad people are ignored, because bad people may say anything.',
  'speaker-binds': 'Only good speakers create obligations. A statement binds the target only when the speaker is assumed good. This is why the same matrix can give different answers under different assumptions.',
  'try-subsets': 'Assume a set of people is good and check every statement made by those people. With at most six people there are at most 64 sets, so each can be tested. The set that passes and has the most members is the answer.',
  'keep-largest': 'A set that passes every check is consistent, and it is a candidate. Keep the largest consistent set seen so far. When every set has been tried, that largest one is the answer.',
  'enumerate-subsets': 'Try every subset of people as the good set. For each one, check the claims of its members. This is simple and always correct, and with six people it is fast.',
  'backtrack-prune': 'Decide each person as good or bad in turn, and stop a branch as soon as a claim breaks. This can skip many subsets, but it is harder to write and the worst case is still exponential.',
  'greedy-add': 'Add people one at a time whenever the group stays consistent. This is quick but can miss the best set, because an early choice may block a larger group. It is therefore not used.',
  'chosen-strategy': 'Enumerate every subset as the assumed good set, check its claims, and keep the largest consistent one. The bit mask makes each subset a single number, so the whole search is small and exact.',
}

// Implementation scenes: each draws from the trace frames whose phase matches.
const IMPLEMENTATION = {
  'assume-subset': { phases: ['valid', 'broken'], text: 'Each subset is assumed to be the good set in turn.' },
  'check-claims': { phases: ['broken'], text: 'The claims of the assumed good members are checked one by one.' },
  'consistent': { phases: ['valid'], text: 'A subset with no broken claim is consistent, and it may be the answer.' },
  'contradiction': { phases: ['broken'], text: 'A good member contradicts a claim, so this subset is rejected.' },
  'result': { phases: ['done'], text: 'The largest consistent good set is the answer.' },
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (id === 'input-output') {
    const statements = run?.input?.statements
    const size = statements ? `This run has ${statements.length} people. ` : ''
    return [{ title: scene.title, narration: `${TEXT[id]} ${size}`.trim() }]
  }
  if (id === 'expected-answer') {
    const result = run?.result
    return [{ title: scene.title, narration: result === undefined ? TEXT[id] : `${TEXT[id]} For this run the answer is ${result}.` }]
  }
  if (EDGE[id]) {
    const { key, text } = EDGE[id]
    const answer = answerOf(edgeExamples[key])
    return [{ title: scene.title, narration: `${text} For this example the answer is ${answer}.` }]
  }
  if (IMPLEMENTATION[id]) {
    const { phases, text } = IMPLEMENTATION[id]
    const steps = run ? run.frames.filter(frame => phases.includes(frame.phase)) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${text} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${text} No assumption in this run reaches this step.` }]
  }
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
