// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENE_EXAMPLE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The pairs, their gaps, the budget and the answer for one input.
function ExampleCard({ example }) {
  const { result, frames } = buildTrace(example);
  const gaps = frames[0].diffs;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Gaps between pairs">
      {gaps.map((gap, i) => <span key={i} style={chip}>pair {i + 1}: gap {gap}</span>)}
    </div>
    <small>budget {example.k1 + example.k2} (k1 {example.k1} + k2 {example.k2})</small>
    <output aria-label="Answer for this example">{`Sum of squares: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the gaps, the capped gaps and the search state.
function StepState({ step }) {
  const capped = step.capped ?? step.diffs;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Gaps after this step">
      {capped.map((gap, i) => <span key={i} style={chip}>{step.diffs[i]} → {gap}</span>)}
    </div>
    <small>search range [{step.lo}, {step.hi}] · threshold {step.t >= 0 ? step.t : '—'} · operations left {step.remaining}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Each pair gives one gap, and the budget is the two limits added together.</p>
    {run && <ExampleCard example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `${run.result}` : ''}</output>
  </>;
  if (id === 'budget-rule') return <ExampleCard example={run?.input ?? edgeExamples.tiedLargest} />;
  if (EDGE_SCENE_EXAMPLE[id]) return <ExampleCard example={edgeExamples[EDGE_SCENE_EXAMPLE[id]]} />;
  if (id === 'edge-empty') return <p role="note">An empty input is rejected by the input check, so no pair is processed.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (run && ['lower-the-top', 'threshold-question', 'leftover-ties', 'one-unit-at-a-time', 'sort-and-level', 'threshold-search', 'chosen-strategy'].includes(id)) return <ExampleCard example={run.input} />;
  return null;
}
