// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_EXAMPLE = {
  'edge-boundary': 'boundary',
  'edge-large-patience': 'largePatience',
  'edge-nearby-impatient': 'nearbyImpatient',
  'edge-two-servers': 'twoServers',
  'edge-long-chain': 'longChain',
  'edge-star': 'star',
  'edge-master-silent': 'twoServers',
  'edge-mixed-patience': 'star',
};

// Shows the input (edges and patience) and the answer the trace gives for it.
function ExampleCard({ input, label }) {
  const { result } = buildTrace(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small aria-label="Example input">{label}: patience {JSON.stringify(input.patience)} · edges {JSON.stringify(input.edges)}</small>
    <output aria-label="Answer for this example">{`First idle second: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { dist = [], patience = [], info = [], current, answer } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Hop distances">
      {dist.map((d, i) => <span key={i} style={chip}>server {i}: {d} hop{d === 1 ? '' : 's'}</span>)}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Computed arrivals">
      {info.length ? info.map(row => <span key={row.i} style={{ ...chip, borderColor: row.i === current ? 'var(--primary)' : 'var(--border)' }}>
        server {row.i}: round {row.round}, last send {row.lastSend}, arrival {row.arrival}
      </span>) : <em>no server computed yet</em>}
    </div>
    <small>Latest arrival so far: {answer}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: <code>edges</code> and <code>patience</code>. Output: one number, the first idle second.</p>
    {run && <ExampleCard input={run.input} label="Current input" />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the first idle second is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'timing-rule') return <>
    <p>Round trip = 2 times the hop distance. Example with two servers:</p>
    <ExampleCard input={edgeExamples.twoServers} label="Two servers" />
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>Example input for this case:</p>
    <ExampleCard input={edgeExamples[EDGE_EXAMPLE[id]]} label={id.replace('edge-', '')} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (['hop-distance', 'last-send', 'idle-second', 'simulate-seconds', 'track-messages', 'per-server-formula', 'chosen-strategy'].includes(id)) {
    const beats = getLearningSteps({ scene, run });
    return <p>{beats[0]?.narration}</p>;
  }
  return null;
}
