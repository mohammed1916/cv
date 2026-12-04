// Scenes for the guided story. Text scenes show their authored example; implementation scenes show the trace state.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

const EDGE_EXAMPLE = {
  'edge-singleton': 'single',
  'edge-all-equal': 'allEqual',
  'edge-already-continuous': 'shuffledRun',
  'edge-duplicates': 'duplicates',
  'edge-wide-gap': 'wideGap',
  'edge-window-ends': 'boundary',
};

// The example array for an edge scene, with the answer the solver's trace produces for it.
function EdgeExample({ id }) {
  const key = EDGE_EXAMPLE[id];
  if (!key) return null;
  const nums = edgeExamples[key];
  const answer = buildTrace(nums).result;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example array">{nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>
    <output aria-label="Answer for this example">{`Replacements needed: ${answer}`}</output>
  </div>;
}

// Implementation beat: the window state after this trace frame.
function TraceState({ step }) {
  const { values, l, r, count, best } = step.snapshot;
  const inWindow = l >= 0 ? values.slice(l, r + 1) : [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Distinct sorted values">{values.map(v => <span key={v} style={{ ...chip, border: inWindow.includes(v) ? '2px solid var(--text)' : chip.border }}>{v}</span>)}</div>
    {l >= 0 && <small>window {values[l]} to {values[r]} keeps {count} · best replacements so far {best}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  const id = scene.id;
  if (beat?.step) return <TraceState step={beat.step} />;
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{beat?.narration ?? ''}</p>
    <EdgeExample id={id} />
  </div>;
}
