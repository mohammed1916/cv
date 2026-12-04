// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, outcome } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_FOR_SCENE = {
  'box-rule': 'shared',
  'edge-one-ball': 'one',
  'edge-single-digits': 'singleDigits',
  'edge-shared-box': 'shared',
  'edge-hundred': 'hundred',
  'edge-two-digit-box': 'ties',
  'edge-ties': 'ties',
  'edge-cap': 'cap',
};

// Box counts for a fixed example: each box with its ball count, as chips.
function BoxRow({ input }) {
  const { counts, result } = outcome(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Boxes for this example">
      {Object.entries(counts).map(([box, count]) => <span key={box} style={chip}>box {box} × {count}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Largest box: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the boxes after this operation.
function StepState({ beat }) {
  const { step, narration } = beat;
  const counts = step.snapshot?.counts ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{narration}</p>
    {step.ball !== null && step.ball !== undefined && <small>ball {step.ball}{step.box !== null && step.box !== undefined ? ` · box ${step.box}` : ''}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Counts per box">
      {Object.keys(counts).length ? Object.entries(counts).map(([box, count]) => <span key={box} style={chip}>box {box} × {count}</span>) : <em>no balls placed yet</em>}
    </div>
    {step.phase === 'done' && <output aria-label="Answer">{`Answer: ${step.result}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState beat={beat} />;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    <small aria-label="Input">{run ? `lowLimit ${run.input.lowLimit}, highLimit ${run.input.highLimit}` : ''}</small>
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>
  </>;
  const exampleKey = EXAMPLE_FOR_SCENE[id];
  return <>
    <p>{beat?.narration}</p>
    {exampleKey && <BoxRow input={edgeExamples[exampleKey]} />}
  </>;
}
