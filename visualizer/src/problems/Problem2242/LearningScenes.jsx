// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const RADIUS = 80;
const CENTER = 100;

// A small static graph: node i shows its score, and the path (if any) is highlighted.
function MiniGraph({ input, path = [] }) {
  const n = input.scores.length;
  const pos = i => {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    return { x: CENTER + RADIUS * Math.cos(angle), y: CENTER + RADIUS * Math.sin(angle) };
  };
  const onPath = new Set(path);
  return <svg viewBox="0 0 200 200" role="img" aria-label="Example graph" style={{ width: '100%', maxWidth: 220, height: 'auto' }}>
    {input.edges.map(([a, b]) => {
      const p = pos(a), q = pos(b);
      return <line key={`${a}-${b}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="var(--text-muted)" strokeWidth={1.5} />;
    })}
    {input.scores.map((s, i) => {
      const p = pos(i);
      return <g key={i}>
        <circle cx={p.x} cy={p.y} r={16} fill={onPath.has(i) ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--text-muted)" />
        <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11" fill={onPath.has(i) ? 'var(--surface)' : 'var(--text)'}>{`${i}:${s}`}</text>
      </g>;
    })}
  </svg>;
}

// Result for an example input, computed by the same trace the visualizer uses.
function ExampleAnswer({ input }) {
  const { result } = buildTrace(input);
  return <output aria-label="Answer for this example">{result < 0 ? 'No four-node path, so the answer is -1.' : `Best total for this example: ${result}.`}</output>;
}

function EdgeScene({ example }) {
  const input = edgeExamples[example];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <MiniGraph input={input} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {input.scores.map((s, i) => <span key={i} style={chip}>node {i} = {s}</span>)}
    </div>
    <ExampleAnswer input={input} />
  </div>;
}

// Trace beat for the implementation and walkthrough scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.path && <small>path {step.path.join(' - ')}</small>}
    <output aria-label="Best so far">{`best ${step.best}`}</output>
  </div>;
}

const EDGE_EXAMPLE = {
  'edge-star': 'star',
  'edge-one-chain': 'chain',
  'edge-triangle': 'triangle',
  'edge-no-edges': 'noEdges',
  'edge-equal-scores': 'equalScores',
  'edge-cycle': 'equalScores',
  'edge-shared-neighbour': 'hub',
  'edge-hub-top-three': 'hub',
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an object with scores for four to eight nodes and a list of undirected edges. Output: the best total of one four-node path, or -1.</p>
    <MiniGraph input={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'path-rule') return <>
    <p>A valid sequence is c - u - v - d: u and v are joined by an edge, c is a neighbour of u, and d is a neighbour of v. All four nodes must be different.</p>
    <MiniGraph input={run.input} path={run.frames.find(f => f.path)?.path ?? []} />
  </>;
  if (EDGE_EXAMPLE[id]) return <>{beat?.narration && <p>{beat.narration}</p>}<EdgeScene example={EDGE_EXAMPLE[id]} /></>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p role="status">{beat.narration}</p>;
  return null;
}
