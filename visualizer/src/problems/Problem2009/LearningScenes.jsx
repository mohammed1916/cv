// Scenes for the guided story. Text scenes show their authored example; implementation scenes show the trace state.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };
const cell = { minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' };
const marker = { minWidth: 44, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, color: 'var(--text)' };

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

// Implementation beat: the distinct sorted values as cells, with L and R pointers and the allowed span.
function TraceState({ step }) {
  const { values, l, r, count, best, n } = step.snapshot;
  const hasWindow = l >= 0;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Distinct sorted values">
      {values.map((v, i) => {
        const inside = hasWindow && i >= l && i <= r;
        return <span key={`v${i}`} style={{ ...cell, border: inside ? '2px solid var(--text)' : cell.border, fontWeight: inside ? 700 : 400 }}>{v}</span>;
      })}
    </div>
    <div style={row} aria-label="Pointers">
      {values.map((_, i) => <span key={`p${i}`} style={marker}>{hasWindow && i === l ? 'L' : ''}{hasWindow && i === r ? 'R' : ''}</span>)}
    </div>
    {hasWindow
      ? <small>allowed span {values[l]} to {values[l] + n - 1} (width n - 1 = {n - 1}) · kept {count} · replaced {n - count} · best so far {best}</small>
      : <small>n = {n} · best so far {best}</small>}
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
