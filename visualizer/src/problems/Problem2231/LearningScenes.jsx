// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, explainExample } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// A worked example: its digits, the two pools and the answer it produces.
function ExampleCard({ num }) {
  const { digits, odd, even, answer, changed } = explainExample(num);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example digits">{digits.map((d, i) => <span key={i} style={chip}>{d}</span>)}</div>
    <small>odd pool {odd.join(' ') || 'empty'} · even pool {even.join(' ') || 'empty'}</small>
    <output aria-label="Answer for this example">{`${num} becomes ${answer}${changed ? '' : ' (unchanged)'}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function PhaseState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Answer so far">
      {step.out.length ? step.out.map((d, i) => <span key={i} style={chip}>{d}</span>) : <em>no digits placed yet</em>}
    </div>
    <small>odd pool {step.odd.join(' ') || 'empty'} · even pool {step.even.join(' ') || 'empty'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with num, an integer from 1 to 1000000000. Output: the largest reachable number.</p>
    {run && <ExampleCard num={run.input.num} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'digit-parity-rule') return <>
    <p>Only same-parity digits may trade places. Odd and even digits keep their own kind of position.</p>
    <ExampleCard num={edgeExamples.crossParity} />
  </>;
  if (id === 'edge-single-digit') return <ExampleCard num={edgeExamples.single} />;
  if (id === 'edge-all-even') return <ExampleCard num={edgeExamples.allEven} />;
  if (id === 'edge-all-odd') return <ExampleCard num={edgeExamples.allOdd} />;
  if (id === 'edge-zero-digit') return <ExampleCard num={edgeExamples.zeroDigit} />;
  if (id === 'edge-repeated-digits') return <ExampleCard num={edgeExamples.repeated} />;
  if (id === 'edge-already-largest') return <ExampleCard num={edgeExamples.repeated} />;
  if (id === 'edge-cross-parity') return <ExampleCard num={edgeExamples.crossParity} />;
  if (id === 'edge-no-leading-zero') return <ExampleCard num={edgeExamples.zeroDigit} />;
  if (beat?.step) return <PhaseState step={beat.step} />;
  return null;
}
