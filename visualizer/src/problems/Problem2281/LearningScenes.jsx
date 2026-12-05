// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace.
import { edgeExamples, answerFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function StrengthRow({ strength }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Strengths">
      {strength.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Total over all groups: ${answerFor(strength)}`}</output>
  </div>;
}

// Trace beat for the implementation and walkthrough scenes: the state after this operation.
function StepState({ step, run }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.i >= 0 && <small>wizard {step.i} · groups from {step.l} to {step.r}</small>}
    <output aria-label="Running total">{`Running total: ${step.total}`}</output>
    <small>{`Strengths: ${run.input.strength.join(', ')}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <p>Input: a JSON object with a strength array of 1 to 12 integers, each from 1 to 20. Output: one number, the total of minimum times sum over every group, modulo 1000000007.</p>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'subarray-rule') return <>
    <p>Every contiguous group contributes its minimum times its sum. Here is the rule on a small array.</p>
    <StrengthRow strength={edgeExamples.mixed} />
  </>;
  if (id === 'edge-single-wizard') return <>
    <p>Example: one wizard. Its only group is itself.</p>
    <StrengthRow strength={edgeExamples.single} />
  </>;
  if (id === 'edge-equal-pair') return <>
    <p>Example: two equal strengths. The pair is counted once, under the left wizard.</p>
    <StrengthRow strength={edgeExamples.equalPair} />
  </>;
  if (id === 'edge-repeated-minima') return <>
    <p>Example: the minimum 1 repeats. Ownership by leftmost minimum keeps each group single.</p>
    <StrengthRow strength={edgeExamples.repeatedMinima} />
  </>;
  if (id === 'edge-large-strength') return <>
    <p>Example: the largest allowed strengths. Products grow quickly, so exact integers are used.</p>
    <StrengthRow strength={edgeExamples.largeStrengths} />
  </>;
  if (id === 'edge-zigzag') return <>
    <p>Example: alternating high and low values.</p>
    <StrengthRow strength={edgeExamples.zigzag} />
  </>;
  if (id === 'edge-mixed-run') return <>
    <p>Example: a mixed run with no repeated pattern.</p>
    <StrengthRow strength={edgeExamples.mixed} />
  </>;
  if (id === 'edge-length-bound') return <p role="note">More than 12 wizards is rejected by the input check, so the trace stays inspectable.</p>;
  if (id === 'edge-value-bound') return <p role="note">A strength outside 1 to 20 is rejected by the input check before any step runs.</p>;
  if (beat?.step) return <StepState step={beat.step} run={run} />;
  return null;
}
