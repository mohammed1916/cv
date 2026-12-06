// Scenes for the guided story. Requirement scenes show their authored example on a grid; implementation scenes draw the trace frame.
import { edgeInputFor, getLearningSteps, EDGE } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const SIZE = 20;

function Operations({ ops }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Operations">
    {ops.map(([kind, [x, y]], i) => <span key={i} style={chip}>{kind} ({x}, {y})</span>)}
  </div>;
}

// Draws the stored points (with counts), the query, and for a query every square it completes.
// The square for a diagonal partner (px, py) has corners (px, py), (px, qy), (qx, py) and the query (qx, qy).
function SquareGrid({ counts, query }) {
  const [qx, qy] = query ?? [];
  const squares = query ? counts.flatMap(([key, c]) => {
    const [px, py] = key.split(',').map(Number);
    if (px === qx || Math.abs(px - qx) !== Math.abs(py - qy)) return [];
    const others = (counts.find(([k]) => k === `${px},${qy}`)?.[1] ?? 0) * (counts.find(([k]) => k === `${qx},${py}`)?.[1] ?? 0);
    return [{ px, py, ways: c * others }];
  }) : [];
  const cell = 14, pad = 12, w = SIZE * cell + pad * 2;
  const X = x => pad + x * cell, Y = y => pad + (SIZE - y) * cell;
  return <svg viewBox={`0 0 ${w} ${w}`} width="100%" style={{ maxWidth: 300, display: 'block', margin: '0 auto' }} role="img" aria-label="Grid of stored points and the query">
    {Array.from({ length: SIZE + 1 }, (_, i) => <g key={i}>
      <line x1={X(i)} y1={Y(0)} x2={X(i)} y2={Y(SIZE)} stroke="var(--border)" strokeWidth={0.5} />
      <line x1={X(0)} y1={Y(i)} x2={X(SIZE)} y2={Y(i)} stroke="var(--border)" strokeWidth={0.5} />
    </g>)}
    {squares.map(({ px, py, ways }) => <polygon key={`${px},${py}`} aria-label={`Square through (${px}, ${py})`}
      points={[[px, py], [px, qy], [qx, py], [qx, qy]].map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}
      fill={ways ? 'var(--primary)' : 'none'} fillOpacity={0.15} stroke="var(--primary)" strokeDasharray={ways ? undefined : '3 2'} strokeWidth={1.5} />)}
    {counts.map(([key, c]) => { const [x, y] = key.split(',').map(Number); return <g key={key}>
      <circle cx={X(x)} cy={Y(y)} r={4} fill="var(--surface2)" stroke="var(--text)" strokeWidth={1}><title>{`(${x}, ${y}) x${c}`}</title></circle>
      {c > 1 && <text x={X(x) + 5} y={Y(y) - 4} fontSize={7} fill="var(--text)">{`×${c}`}</text>}
    </g>; })}
    {query && <circle cx={X(qx)} cy={Y(qy)} r={5.5} fill="none" stroke="var(--primary)" strokeWidth={2}><title>{`Query (${qx}, ${qy})`}</title></circle>}
  </svg>;
}

// Stored counts after applying operations up to (and excluding) the last one, plus that last query.
function stateOf(ops) {
  const counts = new Map();
  let query = null;
  for (const [kind, [x, y]] of ops) {
    if (kind === 'add') counts.set(`${x},${y}`, (counts.get(`${x},${y}`) ?? 0) + 1);
    else query = [x, y];
  }
  return { counts: [...counts.entries()], query };
}

// The stored points and the answers, for the trace frame of an implementation scene.
function StepState({ step }) {
  const { counts = [], results = [], extra = {} } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <SquareGrid counts={counts} query={extra.query} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Stored points">
      {counts.length ? counts.map(([key, c]) => <span key={key} style={chip}>({key}) × {c}</span>) : <em>no points stored</em>}
    </div>
    {extra.query && <output aria-label="Query answer">{`Query (${extra.query[0]}, ${extra.query[1]}) → ${extra.found}`}</output>}
    <small>Answers so far: {results.length ? results.join(', ') : 'none'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    <Operations ops={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    <output aria-label="Expected answer">{run.result.join(', ') || 'none'}</output>
  </>;
  if (beat?.step) return <>
    <p>{beat.narration}</p>
    <StepState step={beat.step} />
  </>;
  const input = edgeInputFor(id);
  if (input) {
    const { counts, query } = stateOf(input);
    return <>
      <p>{beat?.narration}</p>
      <SquareGrid counts={counts} query={query} />
      <Operations ops={input} />
      <output aria-label="Answer for this example">{`Answer: ${EDGE[id].answer.join(', ')}`}</output>
    </>;
  }
  return <p>{beat?.narration}</p>;
}
