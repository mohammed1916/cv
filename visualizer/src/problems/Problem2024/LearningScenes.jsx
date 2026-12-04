// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function ExampleAnswer({ input }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>{input.answerKey}  k = {input.k}</span>
    <output aria-label="Answer for this example">{`Longest run: ${answerOf(input)}`}</output>
  </div>;
}

// Reuses the same trace as the algorithm so the scene never disagrees with it.
function answerOf(input) { return buildTrace(input).result; }

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { answerKey, k, letter, l, r, flips, best, bestLetter } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {l >= 0 && <small>window {l} to {r} for {letter} · {flips} flip(s) of budget {k}</small>}
    <span style={chip} aria-label="Best so far">best {best}{bestLetter ? ` (${bestLetter})` : ''}</span>
    {answerKey && <small>key {answerKey}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an answer key of T and F, and a budget k. Output: the longest run that can be made uniform with at most k flips.</p>
    <ExampleAnswer input={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'flip-rule') return <>
    <p>Pick a target letter. Every answer that differs from it inside the run is one flip.</p>
    <ExampleAnswer input={edgeExamples.mixed} />
  </>;
  if (id === 'edge-single-answer') return <ExampleAnswer input={edgeExamples.single} />;
  if (id === 'edge-uniform-input') return <ExampleAnswer input={edgeExamples.uniform} />;
  if (id === 'edge-zero-budget') return <ExampleAnswer input={edgeExamples.zeroBudget} />;
  if (id === 'edge-budget-covers') return <ExampleAnswer input={edgeExamples.budgetCovers} />;
  if (id === 'edge-alternating') return <ExampleAnswer input={edgeExamples.alternating} />;
  if (id === 'edge-mixed-blocks') return <ExampleAnswer input={edgeExamples.mixed} />;
  if (id === 'edge-tie-letters') return <ExampleAnswer input={edgeExamples.zeroBudget} />;
  if (id === 'edge-empty-rejected') return <p role="note">An empty answer key is rejected by the input check. The problem needs at least one answer.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
