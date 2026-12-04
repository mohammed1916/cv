// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. They are written for this visualizer and are not copied from any problem statement.
// team: 1 = tagger ("it"), 0 = runner. dist: how far a tagger can reach along the line.
export const edgeExamples = {
  noTagger: { team: [0, 0, 0], dist: 2 },
  noRunner: { team: [1, 1, 1], dist: 2 },
  single: { team: [1], dist: 1 },
  earlierUnreachable: { team: [0, 0, 1, 0, 1], dist: 1 },
  tightReach: { team: [1, 0, 0, 0, 0, 1], dist: 1 },
  sharedRunner: { team: [1, 0, 1], dist: 1 },
}

// Each requirement scene shows one edge case, using one of the examples above.
const EDGE = {
  'edge-no-tagger': ['noTagger', 'There is no tagger in this line, so nobody can catch anyone.'],
  'edge-no-runner': ['noRunner', 'Every person is a tagger, so there is no runner to catch.'],
  'edge-single-person': ['single', 'A line with one person who is a tagger has nobody to catch.'],
  'edge-earlier-unreachable': ['earlierUnreachable', 'The runner at index 0 is too far from the tagger at index 2, so the scan moves past it for good.'],
  'edge-exact-reach': ['tightReach', 'The runner at index 1 sits exactly dist away from the tagger at index 0, and that distance still counts as reachable.'],
  'edge-shared-runner': ['sharedRunner', 'Taggers at index 0 and index 2 both reach the runner at index 1, but a runner can be caught only once.'],
  'edge-one-catch-each': ['sharedRunner', 'Each tagger catches at most one runner, so the tagger at index 2 catches nothing after the first catch.'],
  'edge-tight-distance': ['tightReach', 'With dist 1, a tagger reaches only its immediate neighbours, so the far taggers and runners do not match.'],
}

const PROBLEM = {
  'input-output': 'The input is a team array of 0 and 1 values, plus a distance. A 1 is a tagger and a 0 is a runner.',
  'expected-answer': 'The answer is the largest number of runners that can each be caught by a distinct tagger within dist. Only that count is returned.',
}

const TEXT = {
  'intuition-pointer': 'Taggers are processed from left to right, and one pointer moves forward over runners that are still unused. The pointer never moves back, so the whole scan is linear. Each runner is looked at once.',
  'intuition-window': 'A tagger at index i can only catch runners from i minus dist to i plus dist. That window slides right as the tagger moves right, so the earliest unused runner is the best one to take.',
  'intuition-skip': 'A runner left of the current window can never be reached by a later tagger, because later windows start even further right. So the pointer can discard it without losing any catch.',
  'alt-try-all-pairs': 'Trying every tagger and runner pair and keeping the best set is correct but slow. The number of combinations grows very fast with the line length.',
  'alt-max-matching': 'Viewing taggers and runners as two sides of a graph and finding a maximum matching also works. It is more general than this problem needs, so the cost is higher than necessary.',
  'alt-nearest-greedy': 'Each tagger takes the leftmost unused runner it can reach, and the pointer skips anything out of range. The leftmost choice is safe because later taggers can only reach that runner from further right.',
  'chosen-strategy': 'Use one forward pointer with the leftmost-reachable rule. Each person is passed over at most a bounded number of times, so the work is linear.',
}

const PHASE = {
  start: 'The pointer starts at index 0 with nobody caught yet.',
  window: 'The scan has reached a tagger, so its reach window is computed.',
  catch: 'The leftmost unused runner inside the window is caught.',
  skip: 'No unused runner is inside this tagger’s window, so nothing is caught here.',
  done: 'The scan has finished, and the count of caught runners is the answer.',
}

const IMPLEMENTATION = ['start', 'window', 'catch', 'skip', 'done']

// Run-independent edge-case beat: the example's answer comes from the trace, so narration matches the code.
function edgeBeat(scene) {
  const [key, sentence] = EDGE[scene.id]
  const { result } = buildTrace(edgeExamples[key])
  return [{ title: scene.title, narration: `${sentence} The trace returns ${result}.` }]
}

// One beat per trace frame of the matching phase; the phase id comes from the trace.
function implementationBeats(scene, run) {
  if (!run) return []
  const steps = run.frames.filter(frame => frame.phase === scene.id)
  if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE[step.phase]} ${step.message}`, step }))
  return [{ title: scene.title, narration: `${PHASE[scene.id]} This input never reaches this phase.` }]
}

export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) return implementationBeats(scene, run)
  if (EDGE[scene.id]) return edgeBeat(scene)
  if (scene.id === 'walkthrough') return [{ title: scene.title, narration: 'The walkthrough replays every trace frame in order. Use the controls to move between catches and skips.' }]
  return [{ title: scene.title, narration: PROBLEM[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
