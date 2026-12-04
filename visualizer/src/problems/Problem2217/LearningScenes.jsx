// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_INPUT = {
  'edge-even-length': edgeExamples.even,
  'edge-odd-length': edgeExamples.odd,
  'edge-one-digit': edgeExamples.oneDigit,
  'edge-no-leading-zero': edgeExamples.fourDigit,
  'edge-first-query': edgeExamples.fourDigit,
  'edge-last-of-length': edgeExamples.oneDigit,
  'edge-overflow': edgeExamples.overflow,
  'edge-max-length': edgeExamples.maxLength,
};

// Query-by-query answers for one input, computed by the same trace the visualization uses.
function AnswerRows({ input }) {
  const { result } = buildTrace(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {input.queries.map((query, i) => <span key={`${query}-${i}`} style={chip}>query {query} → {result[i]}</span>)}
    </div>
    <small>length {input.intLength}</small>
  </div>;
}

// Trace beat for the implementation scenes: the half and answer produced by this step.
function FrameState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.q !== undefined && <small>query {step.q}{step.half !== undefined ? ` · first half ${step.half}` : ''}</small>}
    <output aria-label="Answers so far">{`Answers so far: ${step.answers.length ? step.answers.join(', ') : 'none'}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an object with queries and intLength, given as JSON. Output: one number per query.</p>
    {run && <AnswerRows input={run.input} />}
  </>;
  if (id === 'expected-answer') return run ? <>
    <p>For the current input, the answers are:</p>
    <output aria-label="Expected answer">{run.result.join(', ')}</output>
  </> : null;
  if (id === 'half-rule') return <AnswerRows input={edgeExamples.odd} />;
  if (EDGE_INPUT[id]) return <>
    <p>Example for this edge case:</p>
    <AnswerRows input={EDGE_INPUT[id]} />
  </>;
  if (beat?.step) return <FrameState step={beat.step} />;
  return null;
}
