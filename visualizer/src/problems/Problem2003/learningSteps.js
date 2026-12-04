// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, phases } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are invented here, not taken from any problem statement.
export const edgeExamples = {
  noOne: { parents: [-1, 0, 0], nums: [2, 3, 4] },
  rootOne: { parents: [-1, 0, 0], nums: [1, 2, 3] },
  single: { parents: [-1], nums: [1] },
  gap: { parents: [-1, 0, 0], nums: [3, 1, 4] },
  chain: { parents: [-1, 0, 1, 2], nums: [4, 3, 2, 1] },
  offPath: { parents: [-1, 0, 0, 1], nums: [5, 2, 3, 1] },
}

// Which authored example backs each edge-case scene (scenes without an entry are described in text only).
export const EDGE_EXAMPLE = {
  'edge-no-one': 'noOne',
  'edge-root-one': 'rootOne',
  'edge-single-node': 'single',
  'edge-gap': 'gap',
  'edge-deep-one': 'chain',
  'edge-off-path': 'offPath',
}

const TEXT = {
  'input-output': 'The input is a JSON object with parents and nums, where parents[0] is -1 and every genetic value is distinct. The output lists, for each node, the smallest positive value missing from its subtree.',
  'expected-answer': 'Every node gets an answer, and the answer is always at least 1. Nodes whose subtree lacks the value 1 keep the answer 1.',
  'edge-large-value': 'Large genetic values such as 100000 are only labels. A value matters only when it equals one of the small integers 1, 2, 3 and so on. Other large values never block the answer.',
  'edge-empty-input': 'The tree needs at least one node, because node 0 is the root. The parser rejects an empty parents list before any step runs. A single node is still a valid tree, and the single-node scene covers it.',
  'only-one-matters': 'Only nodes whose subtree contains the value 1 can have an answer above 1. Every other subtree is missing 1, so its answer is 1. The search can therefore start from the node holding 1.',
  'climb-path': 'The ancestors of the node holding 1 are exactly the nodes whose subtree contains 1. Walking from that node up to the root visits each of them once. Each step climbs one parent.',
  'count-up': 'Once the subtree values are collected, the answer is found by counting up from 1. The loop stops at the first positive value that is absent from the set.',
  'subtree-per-node': 'A direct method collects the subtree of every node and checks each one. This is correct, but it repeats work for nodes near the root. Most of those nodes can be skipped.',
  'set-per-ancestor': 'Building a fresh set for each ancestor is simple. The climb is short when the tree is shallow, so this method is fast in practice.',
  'answer-bounded': 'With n nodes there are at most n distinct values, so the answer never exceeds n + 1. The counting loop therefore never runs past n + 1.',
  'chosen-strategy': 'Locate the node holding 1, climb to the root, and for each node on the path collect its subtree and count up from 1. Nodes off the path keep the answer 1.',
}

const describe = ({ parents, nums }, answer) =>
  `For parents ${JSON.stringify(parents)} and values ${JSON.stringify(nums)}, the answers are ${JSON.stringify(answer)}.`

const EDGE_TEXT = {
  'edge-no-one': 'No node holds the value 1, so every subtree is missing 1. Every answer is therefore 1.',
  'edge-root-one': 'When the root holds 1, the only path is the root itself plus the nodes whose subtree contains 1. Nodes off that path keep the answer 1.',
  'edge-single-node': 'A single node holding 1 has the subtree {1}, so its answer is 2.',
  'edge-gap': 'A subtree can contain 1 and still miss 2. The answer is then 2, not a larger number.',
  'edge-deep-one': 'When 1 sits at the bottom of a chain, every ancestor subtree contains it, so the climb visits every node.',
  'edge-off-path': 'A node that is not an ancestor of the node holding 1 does not contain 1 in its subtree, so it keeps the answer 1.',
  'edge-large-value': TEXT['edge-large-value'],
  'edge-empty-input': TEXT['edge-empty-input'],
}

export function edgeBeatFor(sceneId) {
  const key = EDGE_EXAMPLE[sceneId]
  const text = EDGE_TEXT[sceneId] ?? sceneId
  if (!key) return text
  const input = edgeExamples[key]
  return `${text} ${describe(input, buildTrace(input).result)}`
}

const IMPLEMENTATION = new Set(phases.map(phase => phase.id))
const phaseDescription = id => phases.find(phase => phase.id === id)?.description ?? ''

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${step.message} ${phaseDescription(scene.id)}`, step }))
  }
  if (EDGE_EXAMPLE[scene.id] || EDGE_TEXT[scene.id]) return [{ title: scene.title, narration: edgeBeatFor(scene.id) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
