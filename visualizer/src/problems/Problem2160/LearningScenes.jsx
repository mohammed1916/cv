// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_EXAMPLE = {
  'edge-two-zeros': 'twoZeros',
  'edge-three-zeros': 'threeZeros',
  'edge-one-zero': 'oneZero',
  'edge-repeated-digits': 'repeated',
  'edge-all-equal': 'allEqual',
  'edge-no-zero': 'noZero',
  'edge-leading-zero-result': 'twoZeros',
};

// Shows one authored example: its digits, the two numbers and the sum.
function ExampleRow({ num }) {
  const trace = buildTrace({ num });
  const sorted = trace.frames[0].digits;
  const { new1, new2 } = trace.frames[trace.frames.length - 1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {sorted.map((digit, i) => <span key={i} style={chip}>{digit}</span>)}
    </div>
    <output aria-label="Answer for this example">{`${new1[0]}${new1[1]} + ${new2[0]}${new2[1]} = ${trace.result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this phase.
function StepState({ step }) {
  const { digits = [], new1 = [], new2 = [], total } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Sorted digits">
      {digits.map((digit, i) => <span key={i} style={chip}>{digit}</span>)}
    </div>
    <small>number one: {new1.length ? new1.join('') : '–'} · number two: {new2.length ? new2.join('') : '–'}{total !== null && total !== undefined ? ` · sum: ${total}` : ''}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a four-digit number from 1000 to 9999. Output: the smallest possible sum.</p>
    <ExampleRow num={run?.input?.num ?? edgeExamples.noZero} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run?.result ?? '–')}</output>
  </>;
  if (id === 'digit-rule') return <>
    <p>Four digits, two numbers, each digit used once. The placement of each digit decides its weight.</p>
    <ExampleRow num={edgeExamples.noZero} />
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <ExampleRow num={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;
  if (id === 'edge-largest-digits') return <output aria-label="Largest digits">{'9 9 9 9 → 99 + 99 = 198'}</output>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
