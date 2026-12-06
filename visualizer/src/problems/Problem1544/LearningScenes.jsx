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

// The stack bottom-to-top; the top cell is outlined so the only comparable letter is easy to see.
function StackView({ letters, removed }) {
  return <div aria-label="Stack" style={{ display: 'grid', gap: 4, justifyItems: 'center', minHeight: 32 }}>
    {removed ? <span style={{ ...chip, textDecoration: 'line-through', opacity: 0.6 }} aria-label="Removed pair letter">{removed}</span> : null}
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
      {letters.length === 0 ? <em>empty stack</em> : letters.map((ch, i) => <span key={i} style={{
        ...chip,
        border: `${i === letters.length - 1 ? 2 : 1}px solid ${i === letters.length - 1 ? 'var(--text)' : 'var(--border)'}`,
      }}>{ch}</span>)}
    </div>
    {letters.length ? <small>top: {letters[letters.length - 1]}</small> : null}
  </div>;
}

// Trace beat: the input with the current letter, the comparison with the stack top, and the stack after this operation.
function TraceState({ step, input }) {
  const snap = step.snapshot ?? {};
  const compare = step.phase === 'inspect' || step.phase === 'cancel' || step.phase === 'push';
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Letters text={input} index={snap.index ?? null} />
    {compare && snap.char ? <output aria-label="Comparison" style={{ fontFamily: 'monospace' }}>
      {snap.top === null ? `current ${snap.char}, no top` : `current ${snap.char} vs top ${snap.top}`}
    </output> : null}
    <StackView letters={snap.stack ?? []} removed={step.phase === 'cancel' ? snap.removed : null} />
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
