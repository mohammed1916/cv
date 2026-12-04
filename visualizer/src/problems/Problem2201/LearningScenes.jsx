// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace phase.
import { EDGE_INPUTS, coverage, edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// One chip per artifact: how many of its cells are dug, and whether that lifts it.
function CoverageRows({ input }) {
  const { rows, answer } = coverage(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {rows.map((row, i) => <span key={i} style={chip}>
      artifact {i} [{row.rect.join(', ')}]: {row.dug} of {row.area} dug {row.ok ? '→ extractable' : '→ buried'}
    </span>)}
    <output aria-label="Answer for this example">{`Extractable: ${answer}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.artifact && <small>{step.count} of {step.area} cells dug in this artifact</small>}
    {step.dug && <small>{step.dug.length} distinct dug cell(s) in the set</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: n, artifacts and dig, as JSON. Output: the number of artifacts that can be extracted.</p>
    <CoverageRows input={run?.input ?? edgeExamples.fullRow} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run?.result ?? '')}</output>
  </>;
  if (id === 'rule-whole-rectangle') return <>
    <p>Each artifact is tested on its own rectangle. One undug cell is enough to keep it buried.</p>
    <CoverageRows input={edgeExamples.oneCellLeft} />
  </>;
  if (EDGE_INPUTS[id]) return <>
    <p>Example for this edge case:</p>
    <CoverageRows input={EDGE_INPUTS[id]} />
  </>;
  if (id === 'store-dug-set' || id === 'count-per-artifact' || id === 'why-not-total' || id === 'scan-rectangle' || id === 'prefix-sums' || id === 'total-count' || id === 'chosen-strategy') {
    return <p>{beat?.narration}</p>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return <p role="status">{beat?.narration ?? scene.title}</p>;
}
