// Scenes for the guided story. Text scenes show their narration; trace scenes show the scan state after one operation.
import { buildTrace } from './algorithm.js';
import { exampleFor, getLearningSteps } from './learningSteps.js';
export { getLearningSteps };

const cell = (ch, status) => ({
  width: 30, height: 36, display: 'grid', placeItems: 'center', fontFamily: 'monospace', fontSize: '1.1rem',
  borderRadius: 6, border: '1px solid var(--border)',
  background: status === 'unmatched' ? 'color-mix(in srgb, var(--danger, #dc2626) 18%, var(--surface2))'
    : status === 'matched' ? 'color-mix(in srgb, var(--success, #16a34a) 18%, var(--surface2))'
      : status === 'open' ? 'color-mix(in srgb, var(--primary) 12%, var(--surface2))' : 'var(--surface2)',
});

// A bracket strip with an optional per-character status, drawn from the trace.
function Strip({ s, status = [], active = -1 }) {
  return <div aria-label="Bracket string" style={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
    {[...s].map((ch, i) => <span key={i} style={{ ...cell(ch, status[i]), outline: i === active ? '2px solid var(--primary)' : 'none' }}>{ch}</span>)}
  </div>;
}

// Example strip for an edge or rule scene, with the answer the trace computes for it.
function ExampleStrip({ s }) {
  const { result, frames } = buildTrace({ s });
  const status = frames.at(-2)?.status ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Strip s={s} status={status} />
    <output aria-label="Answer for this example">{`Answer: ${result} swap${result === 1 ? '' : 's'}`}</output>
  </div>;
}

// Trace beat: the state after one scan operation or the final result.
function StepState({ step, s }) {
  const status = step.status ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {typeof step.i === 'number' && step.i >= 0 && <Strip s={s} status={status} active={step.i} />}
    <output aria-label="Open and unmatched">{`Open: ${step.open} · unmatched ]: ${step.unmatched}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step) return <>
    <p>{beat.narration}</p>
    <StepState step={beat.step} s={run.input.s} />
  </>;
  const example = exampleFor(scene.id);
  const sentences = beat?.narration ? beat.narration.split(/(?<=\.)\s+/) : [];
  return <>
    {sentences.map((sentence, i) => <p key={i}>{sentence}</p>)}
    {example && <ExampleStrip s={example} />}
  </>;
}
