// Scenes for the guided story. Implementation scenes show the trace frame their beat came from.
import { buildTrace, parseInput } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_SCENES = {
  'edge-entire-cancel': edgeExamples.entireCancel,
  'edge-same-case-survives': edgeExamples.sameCase,
  'edge-single-character': edgeExamples.single,
  'edge-no-cancel': edgeExamples.noCancel,
};

function Letters({ text, index }) {
  return <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }} aria-label="Input letters">
    {[...text].map((ch, i) => <span key={i} style={{
      ...chip,
      border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
      opacity: index !== null && index !== undefined && i < index ? 0.5 : 1,
    }}>{ch}</span>)}
  </div>;
}

function StackView({ letters }) {
  return <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center', minHeight: 32 }} aria-label="Stack">
    {letters.length === 0 ? <em>empty stack</em> : letters.map((ch, i) => <span key={i} style={chip}>{ch}</span>)}
  </div>;
}

// Trace beat: the input with the current letter, and the stack after this operation.
function TraceState({ step, input }) {
  const snap = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Letters text={input} index={snap.index ?? null} />
    <StackView letters={snap.stack ?? []} />
  </div>;
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  if (beat?.step) return <TraceState step={beat.step} input={run?.input ?? ''} />;

  if (EDGE_SCENES[id]) {
    const example = EDGE_SCENES[id];
    const result = buildTrace(parseInput(example)).result;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <Letters text={example} />
      <output aria-label="Result for this example">{result === '' ? 'Answer: empty string' : `Answer: ${result}`}</output>
    </div>;
  }

  if (!run) return null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Letters text={run.input} />
    <output aria-label="Answer for this input">{run.result === '' ? 'Answer: empty string' : `Answer: ${run.result}`}</output>
  </div>;
}
