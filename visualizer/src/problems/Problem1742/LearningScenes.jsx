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

// The current ball's digits, each one added into the digit sum that names its box.
function DigitSum({ ball, box }) {
  const digits = String(ball).split('');
  return <div aria-label="Digit sum of the current ball" style={{ display: 'flex', gap: 6, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
    {digits.map((d, i) => <span key={i} style={{ ...chip, fontWeight: 700 }}>{d}</span>)}
    <span>= sum</span>
    <span style={{ ...chip, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }}>{box}</span>
  </div>;
}

// One bar per box that has balls, so the tallest bar is the answer. The box just filled is highlighted.
function BoxBars({ counts, activeBox, result }) {
  const entries = Object.entries(counts).map(([box, count]) => [Number(box), count]).sort((a, b) => a[0] - b[0]);
  if (!entries.length) return <em>no balls placed yet</em>;
  const top = Math.max(...entries.map(([, c]) => c));
  return <div aria-label="Balls per box" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, minHeight: 90 }}>
    {entries.map(([box, count]) => {
      const hot = box === activeBox;
      const isTop = result !== undefined ? count === top : false;
      return <div key={box} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <small>{count}</small>
        <div style={{
          width: 22, height: 12 + count * 14, borderRadius: 4,
          background: hot ? 'var(--primary)' : isTop ? 'var(--success, #2e7d32)' : 'var(--surface2)',
          border: '1px solid var(--border)',
        }} />
        <span style={{ fontFamily: 'monospace', fontWeight: hot ? 700 : 400 }}>{box}</span>
      </div>;
    })}
  </div>;
}

// Trace beat for the implementation scenes: the digit sum, then the bars after this operation.
function StepState({ beat }) {
  const { step, narration } = beat;
  const counts = step.snapshot?.counts ?? {};
  const hasBall = step.ball !== null && step.ball !== undefined;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{narration}</p>
    {hasBall && step.box !== null && step.box !== undefined && <DigitSum ball={step.ball} box={step.box} />}
    <BoxBars counts={counts} activeBox={step.phase === 'done' ? null : step.box} result={step.result} />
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
