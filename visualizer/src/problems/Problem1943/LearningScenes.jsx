// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeAnswers } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

const pieces = list => list.length ? list.map(([s, e, m]) => `[${s}, ${e}) = ${m}`).join('  ') : 'none';

// Segments as chips, then the painting the sweep returns for them.
function Example({ segments, answer }) {
  const result = buildTrace({ segments }).result;
  const matches = JSON.stringify(result) === JSON.stringify(answer ?? result);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Segments">
      {segments.map(([s, e, c], i) => <span key={i} style={chip}>[{s}, {e}, {c}]</span>)}
    </div>
    <output aria-label="Painting for this example">{`Painting: ${pieces(result)}${matches ? '' : ' (check failed)'}`}</output>
  </div>;
}

// Trace beat for implementation scenes: the state after this frame.
function StepState({ step }) {
  const { left, right, total, painting = [], result } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'sweep' && left !== null && <small>stretch [{left}, {right}) · running total {total}</small>}
    <div style={row} aria-label="Pieces so far">
      {painting.length ? painting.map(([s, e, m]) => <span key={`${s}-${e}`} style={chip}>[{s}, {e}) = {m}</span>) : <em>no pieces yet</em>}
    </div>
    {result !== undefined && <output aria-label="Result">{`Answer: ${JSON.stringify(result)}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of [start, end, colour] segments, with one to six segments on a line from 1 to 20. Output: the painted pieces, each with its mixed colour sum.</p>
    <Example segments={run ? run.input.segments : edgeExamples.equalSums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? pieces(run.result) : 'none'}</output>
  </>;
  if (id === 'edge-equal-sums') return <>
    <p>Colours 2 and 3 together make the same total as colour 5 alone, so the stretches merge.</p>
    <Example segments={edgeExamples.equalSums} answer={edgeAnswers.equalSums} />
  </>;
  if (id === 'edge-single-segment') return <>
    <p>One segment, one piece, with its own colour.</p>
    <Example segments={edgeExamples.single} answer={edgeAnswers.single} />
  </>;
  if (id === 'edge-shared-endpoints') return <>
    <p>Two segments with the same endpoints add their colours over the whole interval.</p>
    <Example segments={edgeExamples.sharedEnds} answer={edgeAnswers.sharedEnds} />
  </>;
  if (id === 'edge-gap') return <>
    <p>The stretch from 3 to 5 is not covered, so it has no piece.</p>
    <Example segments={edgeExamples.gap} answer={edgeAnswers.gap} />
  </>;
  if (id === 'edge-touching') return <>
    <p>The segments meet at 4 without overlapping, so 4 starts the second piece.</p>
    <Example segments={edgeExamples.touching} answer={edgeAnswers.touching} />
  </>;
  if (id === 'edge-unit-length') return <>
    <p>The segment [3, 4) is one unit long, and it still forms its own piece.</p>
    <Example segments={edgeExamples.unitLength} answer={edgeAnswers.unitLength} />
  </>;
  if (id === 'edge-distinct-colours') return <p role="note">Two segments with the same colour are rejected by the input check before the trace starts.</p>;
  if (id === 'edge-limits') return <p role="note">More than six segments, a coordinate outside 1 to 20, or a colour outside 1 to 9 is rejected before the trace starts.</p>;
  if (id === 'running-sum' || id === 'boundaries-only' || id === 'merge-rule') return <Example segments={edgeExamples.equalSums} answer={edgeAnswers.equalSums} />;
  if (id === 'chosen-strategy') return <p>Sort the endpoints, then sweep them once, keeping a running total.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
