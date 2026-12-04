// Scenes for the guided story. Requirement scenes show an authored example; implementation scenes show the trace frame.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Example({ input }) {
  const { result, frames } = buildTrace(input);
  const last = frames[frames.length - 1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example input">
      <span style={chip}>differences {JSON.stringify(input.differences)}</span>
      <span style={chip}>lower {input.lower}</span>
      <span style={chip}>upper {input.upper}</span>
    </div>
    <p>Running totals reach {last.low} to {last.high}, a span of {last.high - last.low}.</p>
    <output aria-label="Answer for this example">{`Sequences: ${result}`}</output>
  </div>;
}

// Implementation beat: the offsets reached so far and the span they make.
function FrameState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Running totals">
      {step.offsets.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <small>lowest {step.low} · highest {step.high}{step.count !== null ? ` · count ${step.count}` : ''}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with differences, lower and upper. Output: how many hidden sequences fit.</p>
    <Example input={edgeExamples.mixed} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run?.result ?? 0)}</output>
  </>;
  if (id === 'prefix-range-rule') return <>
    <p>The running totals fix the span; the first value slides within the leftover room.</p>
    <Example input={edgeExamples.mixed} />
  </>;
  if (id.startsWith('edge-')) {
    const example = {
      'edge-single-step': edgeExamples.single,
      'edge-zero-steps': edgeExamples.zeros,
      'edge-all-positive': edgeExamples.rising,
      'edge-span-too-wide': edgeExamples.tooWide,
      'edge-span-exact': edgeExamples.rising,
      'edge-point-window': edgeExamples.zeros,
      'edge-mixed-signs': edgeExamples.mixed,
      'edge-large-values': edgeExamples.large,
    }[id];
    return <Example input={example} />;
  }
  if (beat?.step) return <FrameState step={beat.step} />;
  return null;
}
