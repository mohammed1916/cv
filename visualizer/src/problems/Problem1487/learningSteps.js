import { buildTrace } from './algorithm.js'

// Fixed edge-case inputs. Each requirement scene states the answer its input produces.
export const EDGE_CASES = [
  { id: 'req-one-name', title: 'One name', names: ['solo'],
    note: 'A single request has nothing to compare against. Its name is kept exactly as written.' },
  { id: 'req-all-distinct', title: 'Every name is new', names: ['alpha', 'beta', 'gamma'],
    note: 'When no name repeats, the answer is the input itself. Every check finds a free name, so no suffix is ever built.' },
  { id: 'req-first-repeat', title: 'First repeat', names: ['cat', 'cat'],
    note: 'The second request finds its name already reserved. It becomes the first numbered version of that name.' },
  { id: 'req-repeat-run', title: 'Repeats in a run', names: ['cat', 'cat', 'cat'],
    note: 'The third request does not start the search from one again. The saved counter says the next suffix to try is two.' },
  { id: 'req-independent-bases', title: 'Bases count separately', names: ['x', 'y', 'x', 'y', 'x'],
    note: 'Each base name has its own counter, so the repeats of y never change the numbering for x. The two bases interleave without interference.' },
  { id: 'req-one-letter', title: 'One-letter names', names: ['a', 'a'],
    note: 'A one-letter name is the shortest allowed input, and it repeats the same way a longer name does. The suffix is simply appended after the letter.' },
  { id: 'req-six-letters', title: 'Longest names', names: ['abcdef', 'abcdef'],
    note: 'A six-letter name is the longest allowed name. Appending a suffix makes it longer, and that does not change how the counter works.' },
  { id: 'req-no-parentheses', title: 'No clashes with suffixes', names: ['a', 'b', 'a'],
    note: 'Input names contain only lowercase letters, so a generated name such as a(1) can never equal a name that arrives later. No request ever has to skip a suffix because of a later name.' },
  { id: 'req-twenty-requests', title: 'Twenty requests', names: Array(20).fill('id'),
    note: 'Twenty is the largest allowed number of requests. The last answer is id(19), so the counter climbs by one for each repeat.' },
]

export const answerOf = names => buildTrace({ names }).result

const IMPL_KINDS = { 'impl-start': 'start', 'impl-check': 'check', 'impl-probe': 'probe', 'impl-assign': 'assign', 'impl-done': 'done' }
export { IMPL_KINDS }

const EXTRA = {
  start: 'The answer starts empty, and the reserved set starts empty too.',
  check: 'The check is one hash-set lookup, so it takes expected constant time. A free name is reserved as it is, and a taken name moves on to the counter.',
  probe: 'The search stops at the first free spelling. The counter then moves past it, so the next repeat of this base starts there.',
  assign: 'A free name is reserved unchanged. A numbered name also updates the counter for its base.',
  done: 'Every request now has exactly one answer, in the original order.',
}

const TEXT = {
  'problem-io': 'You receive a list of requested file names in order. You return one name per request, and no two returned names are equal. A name that is not yet used keeps its spelling, and a repeat gets a numbered suffix in parentheses.',
  'problem-goal': 'Every answer must be distinct from every other answer. The suffix you add must be the smallest one that is still free for that base name. The order of the answers follows the order of the requests.',
  'intu-in-order': 'Each answer is fixed at the moment its request arrives. A later request cannot change an earlier answer, so one pass from left to right is enough. Only the names already reserved matter when a request is handled.',
  'intu-set-lookup': 'The reason for a set is fast membership: asking whether a name is reserved should not mean scanning every earlier answer. A hash set answers that question in expected constant time, so each check stays cheap.',
  'intu-counter': 'For one base name, the numbered answers already given form a run: 1, 2, 3, and so on. The next free suffix is therefore just past the last one used. Remembering that number means the search never restarts from one.',
  'alt-brute': 'Brute force keeps a plain list of every answer so far. For each repeat it tries suffix 1, then 2, and so on, scanning the whole list each time. It is correct but slow, because every probe costs a full scan, so the total work can grow cubically in the number of requests.',
  'alt-restart': 'This version keeps a hash set and tries suffixes from one on every repeat. Each lookup is cheap, but a long run of the same name re-walks the same taken suffixes again and again. The total work is quadratic in the worst case, which is simple but wasteful.',
  'alt-counter': 'This version keeps the hash set and also remembers, for each base name, where its suffix search resumes. Each suffix is tried once per base, so the total work is linear in expected time. It costs one extra map, which is a small price for skipping the repeated walks.',
  'sel-choice': 'We choose the counter approach. It needs one hash set for answers and one map from base name to its next suffix. Each request costs expected constant time plus the probes it makes, and the counter removes repeated probes, so the total is linear in expected time.',
}

// Scene beats: text scenes give one beat, requirement scenes give one beat built from their fixed input,
// and implementation scenes give one beat per trace frame of their kind (or a note when none occurs).
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const edge = EDGE_CASES.find(item => item.id === scene.id)
  if (edge) {
    const answer = answerOf(edge.names).join(', ')
    return [{ title: scene.title, narration: `${edge.note} The answer is ${answer}.` }]
  }
  const kind = IMPL_KINDS[scene.id]
  if (kind) {
    const frames = run.frames.filter(frame => frame.phase === kind)
    if (!frames.length) return [{ title: scene.title, narration: 'No request in this input needs this step, so there is nothing new to show. The walkthrough shows every step that does run.' }]
    return frames.map(frame => ({ title: scene.title, narration: `${frame.message} ${EXTRA[kind]}`, step: frame }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
