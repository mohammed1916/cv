// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// Examples are authored here for teaching; they are not copied from any problem statement.
import { definitions } from '../families/collectionStories/definitionGroups/broad.js'
import { teachingDefinition } from './teaching.js'
import { CASES, FLOW, formatInput, describeState } from './flow.js'
import { caseLearningSteps } from '../../components/shared/caseLessons.js'

export { CASES, FLOW }
const caseBeats = caseLearningSteps(teachingDefinition, CASES, { describeState, formatInput })

export const edgeExamples = {
  lastBlocked: { s: '00101', minJump: 2, maxJump: 3 },
  emptyWindow: { s: '0000', minJump: 3, maxJump: 3 },
  fixedDistance: { s: '010100', minJump: 2, maxJump: 2 },
  expiredLaunch: { s: '00100', minJump: 1, maxJump: 2 },
  twoCells: { s: '00', minJump: 1, maxJump: 1 },
  noOpenLanding: { s: '0011', minJump: 2, maxJump: 3 },
}

// Reference answer from the same trace the visualizer uses.
export function solveExample(input) {
  return definitions[1871].build(input).result
}

const verdict = answer => (answer ? 'true' : 'false')

// Requirement scenes: one per edge case. Each describes the example it is paired with and its answer.
const EDGE = {
  'edge-last-blocked': {
    example: edgeExamples.lastBlocked,
    title: 'Edge case: the last position is blocked',
    text: 'In 00101 the final character is 1, so that position can never be landed on. Earlier zeros may still be reachable, but the jump to the end is forbidden. The answer is ',
  },
  'edge-empty-window': {
    example: edgeExamples.emptyWindow,
    title: 'Edge case: the window is empty at first',
    text: 'With minJump 3, positions 1 and 2 have no legal predecessor, because no index is 3 or more steps back. The window only fills once the index reaches minJump. Here position 3 finally sees position 0, so the answer is ',
  },
  'edge-fixed-distance': {
    example: edgeExamples.fixedDistance,
    title: 'Edge case: minJump equals maxJump',
    text: 'When minJump and maxJump are equal, each index has exactly one legal predecessor. A single unreachable link in 010100 cuts the chain, so the answer is ',
  },
  'edge-expired-launch': {
    example: edgeExamples.expiredLaunch,
    title: 'Edge case: a launch expires from the window',
    text: 'In 00100 a reachable launch can fall out of the window on the left when it is more than maxJump steps behind. The count must drop it at that moment. The answer for this string is ',
  },
  'edge-two-cells': {
    example: edgeExamples.twoCells,
    title: 'Edge case: the shortest string',
    text: 'The string 00 has two cells and one forced jump of length 1. Position 0 is reachable and the last cell is open, so the answer is ',
  },
  'edge-no-open-landing': {
    example: edgeExamples.noOpenLanding,
    title: 'Edge case: every landing ahead is blocked',
    text: 'In 0011 the start is open, but both later cells that a jump could reach are 1. Reaching the end needs an open landing, and there is none, so the answer is ',
  },
}

const RULES = {
  'jump-rule': ['A jump moves forward by between minJump and maxJump cells.', 'Position i can be reached only from some reachable j with minJump <= i - j <= maxJump. A 1 is a blocked cell that can never be landed on.'],
  'window-rule': ['The legal launches for destination i form the window [i - maxJump, i - minJump].', 'The window slides right by one each step. Only the count of reachable launches inside it decides the next cell.'],
}

const INTUITION = {
  'reachable-flags': ['Keep one reachable flag for every index.', 'Position 0 starts as reachable, and every later flag is decided once, when its turn comes. Later cells read these flags and never change them.'],
  'window-count': ['Keep how many reachable launches sit in the window.', 'A count answers "is any launch reachable?" in constant time. It rises when a reachable index enters and falls when one leaves.'],
  'decide-once': ['Decide each cell when its turn comes.', 'A destination needs only the window that ends before it. Once decided, its flag is fixed for all later windows.'],
}

const ALTERNATIVES = {
  'rescan-window': ['Rescan the whole window for every destination.', 'Checking each legal launch directly is correct, but it costs up to maxJump reads per index. Long windows make the total work too large.'],
  'prefix-count': ['Use prefix sums of reachable flags.', 'A prefix count gives the number of reachable launches in any window with two subtractions. It is also linear, but it needs an extra array of counts.'],
  'sliding-count': ['Slide one running count across the window.', 'Each index enters and leaves the window at most once, so the count is updated in constant time per step. This is the approach the visualizer follows.'],
}

const SELECTION = {
  'chosen-strategy': ['Choose the sliding count.', 'It keeps one flag per index and one running count. The whole check runs in linear time with no extra array.'],
}

const PROBLEM = {
  'input-output': ['Input: a binary string s with s[0] = 0, plus minJump and maxJump. Output: true if the last index is reachable, otherwise false.', 'Each character is 0 (open) or 1 (blocked). Only zeros can be landed on.'],
}

export const IMPLEMENTATION = ['init', 'loop', 'enter_check', 'enter', 'leave_check', 'leave', 'update', 'return']

// Authored sentence for each trace operation; the frame message adds the values of this step.
const STAGE_NOTE = {
  init: 'Position 0 is the only certain start, so its flag is set first.',
  loop: 'For each destination, the legal predecessor window is computed from minJump and maxJump.',
  enter_check: 'The newest legal launch is checked, and it joins the window only if the index is large enough.',
  enter: 'A reachable entrant raises the count, so the window never has to be rescanned.',
  leave_check: 'The launch that is now too far behind is checked for leaving the window.',
  leave: 'A reachable leaver lowers the count, keeping it equal to the reachable launches in the window.',
  update: 'The destination is decided: a 1 stays blocked, and a 0 is reachable only when the count is positive.',
  return: 'The last index has been decided, so its flag is the answer.',
}

const TEXT = { ...PROBLEM, ...RULES, ...INTUITION, ...ALTERNATIVES, ...SELECTION }

// Beats for every scene. Implementation scenes take one beat per trace frame with the matching codeStage.
export function getLearningSteps({ scene, run }) {
  const cased = caseBeats(scene)
  if (cased) return cased
  if (IMPLEMENTATION.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.codeStage === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${STAGE_NOTE[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${STAGE_NOTE[scene.id]} This operation does not run for the example in view.` }]
  }
  if (EDGE[scene.id]) {
    const { example, title, text } = EDGE[scene.id]
    return [{ title, narration: `${text}${verdict(solveExample(example))}.` }]
  }
  if (scene.id === 'expected-answer') {
    const answer = run ? verdict(run.result) : 'unknown'
    return [{ title: scene.title, narration: `The expected answer for the current input is ${answer}. It is decided by whether the last index is reachable.` }]
  }
  if (scene.id === 'walkthrough') return []
  const [title, narration] = TEXT[scene.id] ?? [scene.title, scene.title]
  return [{ title, narration }]
}
