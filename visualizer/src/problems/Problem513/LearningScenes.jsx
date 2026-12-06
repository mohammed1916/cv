// Guided-learning scenes for Problem 513. Every picture is drawn from the same trace frames
// that the code walkthrough uses, so each scene matches the pseudocode line it names.
import { code } from './algorithm';

// Stage and scene ids for the guided story. The shared wiring can copy these into its own config.
export const learningStages = [
  { id: 'tree', label: 'Tree', title: 'Read the tree by level', scenes: [{ id: 'bl-tree', title: 'The tree by level' }] },
  {
    id: 'queue', label: 'Queue', title: 'Walk the levels with a queue',
    scenes: [
      { id: 'bl-start', title: 'Start with the root' },
      { id: 'bl-level', title: 'First node of a level' },
      { id: 'bl-visit', title: 'Dequeue a node' },
      { id: 'bl-child', title: 'Enqueue children' },
    ],
  },
  { id: 'answer', label: 'Answer', title: 'Read the answer', scenes: [{ id: 'bl-done', title: 'Bottom-left value' }] },
];

const PHASE_OF_SCENE = { 'bl-start': 'start', 'bl-level': 'level', 'bl-visit': 'visit', 'bl-child': 'child', 'bl-done': 'done' };

const NARRATION = {
  'bl-tree': 'Read the tree one level at a time, from the top down. Each node sits under its parent, and the level-order input lists the nodes in this same order. A missing child leaves a gap, so no node is skipped.',
  'bl-start': 'The queue starts with the root alone. Its value is the leftmost value seen so far, so it is recorded before the loop begins.',
  'bl-level': 'Each pass of the loop starts a new level. Everything in the queue belongs to this level, and its first node is the leftmost node of the level.',
  'bl-visit': 'Each node of the current level leaves the front of the queue once. Its children wait behind the rest of the level, so the next level is handled after this one.',
  'bl-child': 'An existing child joins the back of the queue. Left is queued before right, so the next level keeps its nodes in left-to-right order.',
  'bl-done': 'The queue is empty, so no deeper level exists. The leftmost value of the last level that started is the answer.',
};

// Frame used by the static tree scene: nothing is queued or processed yet.
const TREE_FRAME = { phase: 'tree', queue: [], processed: [], levelIds: [], current: null, leftmost: null, depth: 0, activeLine: null, why: '', message: '' };

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  if (scene.id === 'bl-tree') return [{ title: scene.title, narration: NARRATION['bl-tree'], frame: TREE_FRAME }];
  const phase = PHASE_OF_SCENE[scene.id];
  if (!phase) return [];
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${NARRATION[scene.id]} ${frame.message}`, frame }));
}

// The tree drawn by depth. Node states are shown by colour and by a text legend below.
function LevelTree({ run, frame }) {
  const { nodes } = run.tree;
  const byId = new Map(nodes.map(node => [node.id, node]));
  const maxDepth = Math.max(0, ...nodes.map(node => node.depth));
  const width = 500;
  const height = 60 + maxDepth * 70;
  const position = node => ({ x: 30 + node.x * (width - 60), y: 30 + node.depth * 70 });
  const queued = new Set(frame.queue);
  const processed = new Set(frame.processed);
  const leftmostId = frame.levelIds[0] ?? frame.queue[0];
  const answerId = frame.phase === 'done' ? leftmostId : undefined;
  const stateOf = id => {
    if (id === answerId) return 'answer';
    if (id === frame.current) return 'current';
    if (id === leftmostId && frame.phase !== 'tree') return 'leftmost';
    if (queued.has(id)) return 'queued';
    if (processed.has(id)) return 'processed';
    return 'idle';
  };
  const legend = { answer: 'answer', current: 'dequeued now', leftmost: 'leftmost of level', queued: 'in queue', processed: 'done', idle: 'not reached' };
  return <div className="bl-scene">
    <svg className="bl-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Binary tree with node states">
      {nodes.map(node => {
        const from = position(node);
        return [node.leftId, node.rightId].filter(id => id !== null).map(childId => {
          const to = position(byId.get(childId));
          return <line key={`e-${node.id}-${childId}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="bl-edge" />;
        });
      })}
      {nodes.map(node => {
        const { x, y } = position(node);
        const state = stateOf(node.id);
        return <g key={node.id} className={`bl-node bl-node--${state}`}>
          <circle cx={x} cy={y} r={20} />
          <text x={x} y={y} dy="0.35em" textAnchor="middle">{node.val}</text>
        </g>;
      })}
    </svg>
    <div>
      <strong>Queue (front first):</strong>{' '}
      {frame.queue.length === 0
        ? <span>empty</span>
        : <span className="bl-queue">{frame.queue.map((id, index) => <span key={`${index}-${id}`} className="bl-chip">{byId.get(id).val}</span>)}</span>}
    </div>
    <ul className="bl-legend" aria-label="Node states">
      {Object.entries(legend).map(([key, label]) => <li key={key} className={`bl-key bl-key--${key}`}>{label}</li>)}
    </ul>
  </div>;
}

// Lists the values of each level, so the tree can be read row by row.
function LevelRows({ run }) {
  const rows = [];
  for (const node of run.tree.nodes) (rows[node.depth] ??= []).push(node.val);
  return <ol aria-label="Values by level">
    {rows.map((values, depth) => <li key={depth}>Level {depth}: {values.join(', ')}</li>)}
  </ol>;
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null;

  if (scene.id === 'bl-tree') return <>
    <p>{NARRATION['bl-tree']}</p>
    <LevelTree run={run} frame={TREE_FRAME} />
    <LevelRows run={run} />
  </>;

  const frame = beat?.frame ?? run.frames.find(item => item.phase === PHASE_OF_SCENE[scene.id]) ?? run.frames[0];
  const codeLine = frame.activeLine ? code[frame.activeLine - 1] : null;
  return <>
    <p>{NARRATION[scene.id]}</p>
    <LevelTree run={run} frame={frame} />
    {codeLine && <p><code aria-label="Code line for this step">{codeLine.trim()}</code></p>}
    <p>{frame.why}</p>
    <style>{`
      .bl-scene{display:flex;flex-direction:column;gap:10px}
      .bl-svg{width:100%;max-height:340px;border:1px solid var(--border);border-radius:6px}
      .bl-edge{stroke:var(--border);stroke-width:2}
      .bl-node circle{fill:var(--surface2);stroke:var(--border);stroke-width:2}
      .bl-node text{font-family:monospace;font-size:13px;font-weight:600;fill:var(--text)}
      .bl-node--queued circle{fill:#d1fae5;stroke:#10b981}
      .bl-node--processed circle{fill:#e5e7eb;stroke:#9ca3af}
      .bl-node--leftmost circle{fill:#fef3c7;stroke:#f59e0b;stroke-width:3}
      .bl-node--current circle{fill:#dbeafe;stroke:#0284c7;stroke-width:3}
      .bl-node--answer circle{fill:#cffafe;stroke:#06b6d4;stroke-width:3}
      .bl-queue{display:inline-flex;gap:6px;flex-wrap:wrap;vertical-align:middle}
      .bl-chip{padding:4px 8px;border:1px solid #10b981;border-radius:4px;background:#d1fae5;font-family:monospace;font-size:12px;color:#0f172a}
      .bl-legend{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:0;margin:0;font-size:11px}
      .bl-key{padding:2px 6px;border-radius:4px;border:1px solid var(--border)}
      .bl-key--leftmost{background:#fef3c7;color:#0f172a}
      .bl-key--current{background:#dbeafe;color:#0f172a}
      .bl-key--queued{background:#d1fae5;color:#0f172a}
      .bl-key--processed{background:#e5e7eb;color:#0f172a}
      .bl-key--answer{background:#cffafe;color:#0f172a}
    `}</style>
  </>;
}
