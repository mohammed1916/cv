// Scenes for the guided story. Each picture is drawn from the run's input and frames, or from an authored input on this page.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeScenes } from './learningSteps';
import GraphValidTreeScene from './GraphValidTreeScene';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Authored for this page: a tree on five nodes with four edges, used by the tree-shape scene.
const TREE_SHAPE = [5, [[0, 1], [0, 2], [1, 3], [1, 4]]];

// Edge-case scenes: which nodes and edge indexes to highlight in the drawing of their authored example.
const EDGE_FOCUS = {
  'edge-single-node': { markedNodes: [0] },
  'edge-zero-label': { markedNodes: [0] },
  'edge-direction-ignored': { markedEdges: [0] },
  'edge-isolated-node': { markedNodes: [2] },
  'edge-too-many-edges': { markedEdges: [0, 1, 2] },
  'edge-self-loop': { markedEdges: [0], markedNodes: [0] },
  'edge-duplicate-edge': { markedEdges: [0, 1] },
  'edge-right-count-cycle': { markedEdges: [0, 1], markedNodes: [2, 3] },
};

const GROUP_COLORS = ['#93c5fd', '#86efac', '#fcd34d', '#f9a8d4', '#c4b5fd', '#fca5a5', '#5eead4', '#fdba74'];
const LEVEL_COLORS = ['#fde68a', '#93c5fd', '#86efac', '#f9a8d4', '#c4b5fd', '#fca5a5'];
const HOT = '#fde68a';

const keyOf = ([a, b]) => `${a}-${b}`;

// Position of node k on a ring. A single node sits at the centre.
function ringPoint(node, n) {
  const radius = n > 1 ? 80 : 0;
  const angle = (2 * Math.PI * node) / Math.max(n, 1) - Math.PI / 2;
  return [110 + radius * Math.cos(angle), 110 + radius * Math.sin(angle)];
}

// The graph drawn on a ring. Marked edges are drawn thick; marked nodes are filled, and nodeFill can colour each node.
function MiniGraph({ n, edges, label, markedEdges = [], markedNodes = [], nodeFill }) {
  const marked = new Set(markedEdges);
  const hot = new Set(markedNodes);
  return <svg viewBox="0 0 220 220" role="img" aria-label={label} style={{ display: 'block', width: '100%', maxWidth: 220, height: 'auto', margin: '8px auto' }}>
    {edges.map(([a, b], index) => {
      const [x1, y1] = ringPoint(a, n);
      const [x2, y2] = ringPoint(b, n);
      const isMarked = marked.has(index);
      return <line key={`${index}-${keyOf([a, b])}`} x1={x1} y1={y1} x2={x2} y2={y2}
        style={{ stroke: isMarked ? 'var(--primary)' : 'var(--border)', strokeWidth: isMarked ? 4 : 2 }} />;
    })}
    {Array.from({ length: n }, (_, node) => {
      const [x, y] = ringPoint(node, n);
      const fill = nodeFill ? nodeFill(node) : (hot.has(node) ? HOT : null);
      return <g key={node}>
        <circle cx={x} cy={y} r={14} style={{ fill: fill ?? 'var(--surface)', stroke: 'var(--border)', strokeWidth: 1.5 }} />
        <text x={x} y={y + 4} textAnchor="middle" style={{ fontSize: 12, fontWeight: 700, fontFamily: 'monospace', fill: fill ? '#111827' : 'var(--text)' }}>{node}</text>
      </g>;
    })}
  </svg>;
}

// Edge count against the n - 1 a tree needs. Each slot is one edge; red slots are edges beyond the need.
function EdgeCountBar({ n, count }) {
  const needed = Math.max(n - 1, 0);
  const slots = Math.max(needed, count);
  return <figure aria-label={`${count} edges against ${needed} needed`} style={{ margin: '8px 0', display: 'grid', justifyItems: 'center', gap: 6 }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {Array.from({ length: slots }, (_, index) => <span key={index} style={{
        width: 18, height: 18, borderRadius: 4, border: '1px solid var(--border)',
        background: index < count ? (index < needed ? 'var(--primary)' : '#ef4444') : 'transparent',
      }} />)}
    </div>
    <figcaption>{`${count} edge${count === 1 ? '' : 's'}; a tree needs ${needed}`}</figcaption>
  </figure>;
}

// The edges as chips, so each endpoint pair is readable.
function EdgeChips({ edges, markedEdges = [] }) {
  if (!edges.length) return <em>no edges</em>;
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {edges.map(([a, b], index) => <span key={index} style={{ ...chip, fontWeight: markedEdges.includes(index) ? 700 : 400 }}>{`${a} – ${b}`}</span>)}
  </div>;
}

function Verdict({ example }) {
  const { result } = buildTrace(example);
  return <output aria-label="Answer for this example">{result ? 'Valid tree → true' : 'Not a tree → false'}</output>;
}

// Follows parent pointers without changing them, so a frame's array is never altered.
function rootOf(parent, node) {
  let current = node;
  for (let step = 0; step <= parent.length && parent[current] !== current; step++) current = parent[current];
  return current;
}

// Nodes as chips, coloured by their group root. Each group shares one colour.
function GroupBoard({ n, parent, caption }) {
  const roots = Array.from({ length: n }, (_, node) => rootOf(parent, node));
  const groups = new Set(roots).size;
  return <figure aria-label={`${groups} group${groups === 1 ? '' : 's'}`} style={{ margin: '8px 0', display: 'grid', justifyItems: 'center', gap: 6 }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
      {roots.map((root, node) => <span key={node} style={{ display: 'grid', justifyItems: 'center', fontSize: 12 }}>
        <span style={{ minWidth: 30, textAlign: 'center', padding: '3px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 700, background: GROUP_COLORS[root % GROUP_COLORS.length], color: '#111827' }}>{node}</span>
        <small>{`root ${root}`}</small>
      </span>)}
    </div>
    <figcaption>{`${caption ? `${caption} ` : ''}${groups} group${groups === 1 ? '' : 's'}.`}</figcaption>
  </figure>;
}

// Distance in edges from node 0 over the input edges, or -1 when a node is not reached.
function depthsFromZero(n, edges) {
  const depth = Array(n).fill(-1);
  if (n === 0) return depth;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
  depth[0] = 0;
  const queue = [0];
  for (let i = 0; i < queue.length; i++) {
    const u = queue[i];
    for (const v of adj[u]) if (depth[v] < 0) { depth[v] = depth[u] + 1; queue.push(v); }
  }
  return depth;
}

// Leaf trimming: each round removes every node with at most one remaining neighbour. Nodes left over are the core.
function trimRounds(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
  const degree = adj.map(list => list.length);
  const removed = Array(n).fill(-1);
  const rounds = [];
  let remaining = n;
  while (remaining > 0) {
    const leaves = [];
    for (let v = 0; v < n; v++) if (removed[v] < 0 && degree[v] <= 1) leaves.push(v);
    if (!leaves.length) break;
    for (const v of leaves) removed[v] = rounds.length;
    for (const v of leaves) for (const u of adj[v]) if (removed[u] < 0) degree[u] -= 1;
    rounds.push(leaves);
    remaining -= leaves.length;
  }
  return { rounds, removed };
}

function EdgeScene({ id, example }) {
  const [n, edges] = example;
  const focus = EDGE_FOCUS[id] ?? {};
  return <>
    <MiniGraph n={n} edges={edges} label={`Authored example with ${n} nodes`} {...focus} />
    <EdgeChips edges={edges} markedEdges={focus.markedEdges} />
    <EdgeCountBar n={n} count={edges.length} />
    <Verdict example={example} />
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const [n, edges] = run?.input ?? [0, []];
  const frames = run?.frames ?? [];

  if (id === 'input-output') return <>
    <p>Input: a node count n and a list of edges, given as JSON. Output: true or false.</p>
    <MiniGraph n={n} edges={edges} label={`Input graph with ${n} nodes`} />
    <EdgeChips edges={edges} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <MiniGraph n={n} edges={edges} label={`Current graph with ${n} nodes`} />
    <EdgeCountBar n={n} count={edges.length} />
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
  </>;
  if (edgeScenes[id]) {
    const key = edgeScenes[id];
    return <EdgeScene id={id} example={edgeExamples[key]} />;
  }
  if (beat?.step) return <GraphValidTreeScene run={run} step={beat.step} />;
  if (id.startsWith('impl-')) return <p role="status">This input has no cycle, so the cycle step does not run.</p>;
  if (id === 'rule-tree-shape') return <>
    <p>A tree on n nodes has n − 1 edges and no cycle. This authored tree has five nodes and four edges.</p>
    <MiniGraph n={TREE_SHAPE[0]} edges={TREE_SHAPE[1]} label="Authored tree with five nodes" />
    <EdgeCountBar n={TREE_SHAPE[0]} count={TREE_SHAPE[1].length} />
  </>;

  if (id === 'intuition-edge-count') return <>
    <p>Each edge can join at most two groups, so the edge count is compared with n − 1 first.</p>
    <MiniGraph n={n} edges={edges} label={`Input graph with ${n} nodes`} />
    <EdgeCountBar n={n} count={edges.length} />
  </>;

  if (id === 'intuition-merge') {
    const groupFrames = frames.filter(frame => frame.parent && ['init', 'union', 'cycle'].includes(frame.phase));
    if (!groupFrames.length) return <p>The edge count already rules out a tree, so no groups are merged for this input.</p>;
    const shown = groupFrames.slice(0, 6);
    return <>
      {shown.map((frame, index) => <GroupBoard key={index} n={n} parent={frame.parent} caption={frame.message} />)}
      {groupFrames.length > shown.length && <small>{`Showing the first ${shown.length} of ${groupFrames.length} group states.`}</small>}
    </>;
  }

  if (id === 'intuition-acyclic-connected') {
    const counts = frames.filter(frame => frame.phase === 'init' || frame.phase === 'union');
    if (!counts.length) return <p>No edge was merged for this input, so the group count stays at the node count.</p>;
    const last = counts[counts.length - 1];
    return <>
      <p aria-label="Group counts">{counts.map(frame => frame.components).join(' → ')}</p>
      <GroupBoard n={n} parent={last.parent} caption="After the last accepted edge," />
    </>;
  }

  if (id === 'alt-search-from-root') {
    const depth = depthsFromZero(n, edges);
    const reached = depth.filter(value => value >= 0).length;
    return <>
      <MiniGraph n={n} edges={edges} label={`Breadth-first levels from node 0 on ${n} nodes`}
        nodeFill={node => (depth[node] < 0 ? null : LEVEL_COLORS[depth[node] % LEVEL_COLORS.length])} />
      <p>{`Reached ${reached} of ${n} nodes from node 0. Coloured nodes share a level; a level is the number of edges from node 0.`}</p>
    </>;
  }

  if (id === 'alt-trim-leaves') {
    const { rounds, removed } = trimRounds(n, edges);
    const core = removed.map((round, node) => (round < 0 ? node : null)).filter(node => node !== null);
    return <>
      <MiniGraph n={n} edges={edges} label={`Leaf trimming on ${n} nodes`}
        nodeFill={node => (removed[node] < 0 ? null : LEVEL_COLORS[removed[node] % LEVEL_COLORS.length])} />
      <ol>{rounds.map((leaves, index) => <li key={index}>{`Round ${index + 1} removes ${leaves.join(', ')}.`}</li>)}</ol>
      <p>{core.length ? `Core left after trimming: ${core.join(', ')}.` : 'Nothing is left after trimming, so the graph is a tree.'}</p>
    </>;
  }

  if (id === 'alt-union-find') {
    const last = [...frames].reverse().find(frame => frame.parent?.length === n);
    if (!last) return <p>No group state is available for this input.</p>;
    return <GroupBoard n={n} parent={last.parent} caption="Final groups, with each root shown under its node." />;
  }

  if (id === 'chosen-strategy') {
    const STAGES = ['Count edges', 'Union each edge', 'Cycle check', 'Answer'];
    const lastFrame = frames[frames.length - 1];
    const reached = !lastFrame ? 0
      : lastFrame.phase === 'cycle' ? 2
        : lastFrame.phase === 'done' ? (frames.length <= 2 ? 0 : 3)
          : 1;
    return <>
      <ol style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, justifyContent: 'center' }}>
        {STAGES.map((stage, index) => <li key={stage} aria-current={index === reached ? 'step' : undefined} style={{
          ...chip, fontWeight: index === reached ? 700 : 400,
          background: index === reached ? HOT : 'var(--surface2)', color: index === reached ? '#111827' : 'var(--text)',
        }}>{stage}</li>)}
      </ol>
      <p>{`This input stops at: ${STAGES[reached]}.`}</p>
    </>;
  }

  return null;
}
