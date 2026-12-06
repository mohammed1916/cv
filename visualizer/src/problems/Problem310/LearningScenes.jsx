// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// except the edge scenes, which use their own authored small trees (each beat carries sampleRun).
import MinimumHeightTreesScene from './MinimumHeightTreesScene'
import { buildTrace, parseInput } from './algorithm'

// Authored edge trees. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-two-nodes', label: 'Two nodes', input: '{"n": 2, "edges": [[0, 1]]}' },
  { sceneId: 'edge-star', label: 'A star with four leaves', input: '{"n": 5, "edges": [[0, 1], [0, 2], [0, 3], [0, 4]]}' },
  { sceneId: 'edge-path', label: 'A path of six nodes', input: '{"n": 6, "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]}' },
]

// Scene ids for the story, in order. The storyGuide wiring is handled separately.
export const SCENE_IDS = ['input-output', 'leaves-first', 'peel-layer', 'trim-neighbour', 'centres', ...edgeExamples.map(e => e.sceneId)]

// Frame phase drawn by each implementation-style scene.
const PHASE_FOR_SCENE = {
  'leaves-first': 'init',
  'peel-layer': 'layer',
  'trim-neighbour': 'trim',
  centres: 'done',
}

// Narration for each scene. Every beat is two to four sentences, with the frame message appended.
const SCENE_TEXT = {
  'input-output': 'The input is a tree with n nodes and n − 1 edges. The output is every node that gives the smallest possible height when it is used as the root. The picture shows the tree before any trimming starts.',
  'leaves-first': 'A leaf is a node with exactly one neighbour, so it sits on the outside of the tree. Every leaf is found in one pass over the degrees. These leaves form the first layer that will be peeled away.',
  'peel-layer': 'Every current leaf is removed together, because they all sit on the same outer layer. The count of remaining nodes drops by the size of that layer. Removing the layer does not change which nodes are centres.',
  'trim-neighbour': 'Each removed leaf takes one link away from its neighbour. The neighbour\'s link count is lowered by one, and a neighbour that reaches a single link becomes a leaf of the next layer.',
  centres: 'The loop stops once two or fewer nodes remain. Those middle nodes are the centres, and they minimise the height of the tree. The answer is returned in increasing order.',
  'edge-two-nodes': 'With two nodes there is nothing to peel, because both nodes are already centres. The code returns every node without entering the loop.',
  'edge-star': 'In a star, every outer node is a leaf and the hub is the only centre. One layer removes all four leaves at once, and the hub is left alone. The hub is the only node whose farthest node is one step away, so it is the sole centre.',
  'edge-path': 'In a path of six nodes, peeling removes the two ends, then the next two nodes, and two middle nodes remain. Both of those middle nodes are centres, so the answer has two entries.',
}

// Trees are small in the edge scenes, so the sample run is built from authored input.
function sampleFor(sceneId) {
  const example = edgeExamples.find(item => item.sceneId === sceneId)
  return example ? buildTrace(parseInput(example.input)) : null
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const edge = sampleFor(scene.id)
  if (edge) {
    const frame = edge.frames[edge.frames.length - 1]
    return [{ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame, sampleRun: edge }]
  }
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    return run.frames.filter(frame => frame.phase === phase).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const first = run.frames[0]
  return [{ title: scene.title, narration: text, frame: first }]
}

export default function MinimumHeightTreesLearningScene({ scene, beat, run }) {
  const activeRun = beat?.sampleRun ?? run
  const frame = beat?.frame ?? activeRun?.frames?.[0]
  if (!activeRun || !frame) return null
  return <div className="mht-learning">
    <MinimumHeightTreesScene run={activeRun} step={frame} />
    {frame.compare && <p className="mht-learning__compare">
      {frame.compare.left.label}: <b>{frame.compare.left.value}</b> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <b>{frame.compare.right.value}</b>. {frame.compare.verdict}
    </p>}
  </div>
}
