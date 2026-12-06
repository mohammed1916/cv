// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import ConnectedComponentsScene from './ConnectedComponentsScene';
import { buildTrace, parseInput } from './algorithm.js';

// Scene order for the guided story. Each id is used by getLearningSteps and the renderer below.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-undirected', title: 'Undirected edges' },
  { id: 'impl-start', title: 'Build the adjacency lists' },
  { id: 'impl-new-component', title: 'Start a new component' },
  { id: 'impl-visit', title: 'Visit and mark nodes' },
  { id: 'impl-done', title: 'Count the components' },
  { id: 'edge-isolated', title: 'Isolated nodes' },
  { id: 'edge-cycle', title: 'A cycle and a separate node' },
  { id: 'edge-chain', title: 'One long chain' },
  { id: 'intuition-one-pass', title: 'One pass per component' },
];

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-isolated', label: 'Four nodes and no edges', input: '{"n":4,"edges":[]}' },
  { sceneId: 'edge-cycle', label: 'Triangle plus one loner', input: '{"n":4,"edges":[[0,1],[1,2],[2,0]]}' },
  { sceneId: 'edge-chain', label: 'Six nodes in a chain', input: '{"n":6,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5]]}' },
];

// Implementation scenes show the trace frames that match one stage of the search.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-new-component': frame => frame.phase === 'component',
  'impl-visit': frame => frame.phase === 'traverse',
  'impl-done': frame => frame.phase === 'done',
};

const SCENE_TEXT = {
  'input-output': 'The input is a node count n and a list of undirected edges, with nodes numbered from 0 to n minus 1. The output is the number of connected components. A node with no edges still counts as its own component.',
  'req-undirected': 'An undirected edge can be walked in either direction, so each edge is stored twice. Once the edge [u, v] is recorded, u can reach v and v can reach u.',
  'impl-start': 'The graph is built before any search starts. Each neighbour list is filled from the edges.',
  'impl-new-component': 'The outer loop scans the nodes in order. A node that no earlier search reached starts a new component, so the count goes up by one.',
  'impl-visit': 'The search pops a node from the stack, marks it, and pushes its unvisited neighbours. Marking early means no node is handled twice.',
  'impl-done': 'Once every node is visited, the number of starts is the answer.',
  'edge-isolated': 'With no edges, every node is alone in its own component. The loop starts a search at each node, so the answer equals n.',
  'edge-cycle': 'Nodes 0, 1 and 2 form a triangle, so one search reaches all three. Node 3 has no edges and needs its own search, which gives two components.',
  'edge-chain': 'Each edge joins the next node to the chain. A single search starting at node 0 reaches every node, so the answer is 1.',
  'intuition-one-pass': 'The search from one start marks exactly the nodes it can reach. Later starts skip those nodes, so the total work is one visit per node and one scan per edge end.',
};

const LAST = frames => frames[frames.length - 1];

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const filter = IMPLEMENTATION_FILTERS[scene.id];
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }));
  }
  const text = SCENE_TEXT[scene.id];
  return text ? [{ title: scene.title, narration: text, frame: LAST(run.frames) }] : [];
}

export function traceFor(input) {
  return buildTrace(parseInput(input));
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id);
  if (!example) return null;
  const sample = traceFor(example.input);
  const frame = LAST(sample.frames);
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <ConnectedComponentsScene run={sample} step={frame} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>;
}

export default function ConnectedComponentsLearningScene({ scene, beat, run }) {
  const text = SCENE_TEXT[scene.id] ?? scene.title;
  if (!run) return <p>{text}</p>;
  if (scene.id.startsWith('edge-')) return <>
    <p>{text}</p>
    <EdgeExample scene={scene} />
  </>;
  const frame = beat?.frame ?? LAST(run.frames);
  return <>
    <p>{text}</p>
    <ConnectedComponentsScene run={run} step={frame} />
    {frame.message && <p>{frame.message}</p>}
  </>;
}
