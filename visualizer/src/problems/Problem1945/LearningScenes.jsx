// Scenes for the guided story. Each requirement edge case has its own scene; implementation scenes draw the cells of their trace frame.
import { exampleFor } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const cell = active => ({
  minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: active ? 700 : 400,
  background: active ? 'var(--primary)' : 'var(--surface)', color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
});
const row = { display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' };

// Digit cells of a number or digit string. Every cell is one digit that the next sum reads.
function Digits({ text, label }) {
  return <div aria-label={label} style={row}>
    {[...String(text)].map((d, i) => <span key={i} style={cell(true)}>{d}</span>)}
  </div>;
}

// Convert: each letter over its position. A two-digit position keeps both digit cells in one group.
function ConvertBeat({ step, letters }) {
  const pieces = step.pieces ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Letters and positions" style={{ ...row, gap: 12 }}>
      {pieces.map((p, i) => <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
        <span style={cell(false)}>{letters?.[i] ?? '?'}</span>
        <small>{`= ${p}`}</small>
      </div>)}
    </div>
    <small>digit string, groups kept together</small>
    <div aria-label="Digit groups" style={{ ...row, gap: 12 }}>
      {pieces.map((p, i) => <span key={i} style={{ ...row, gap: 3 }}>
        {[...String(p)].map((d, j) => <span key={j} style={cell(true)}>{d}</span>)}
      </span>)}
    </div>
    <output aria-label="Digit string">{`digit string ${step.value}`}</output>
  </div>;
}

// Transform: the digits of the source are added, and the sum becomes the new value.
function TransformBeat({ step }) {
  const source = String(step.source ?? step.value);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>{`digits of ${source}`}</small>
    <Digits text={source} label="Digits being summed" />
    <small>{[...source].join(' + ')} = <output>{step.value}</output></small>
    <span style={chip} aria-label="Current value">value {step.value}</span>
    <small>{`transform ${step.step} of ${step.k}`}</small>
  </div>;
}

// Result: the value after the last transform.
function DoneBeat({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Digits text={step.value} label="Final value" />
    <span style={chip} aria-label="Current value">value {step.value}</span>
    <small>{`after ${step.k} transform(s)`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const example = exampleFor(scene.id);
  if (example) {
    const trace = buildTrace({ s: example.s, k: example.k });
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p>{beat?.narration}</p>
      <div style={row}>
        {[...example.s].map((letter, i) => <span key={i} style={cell(false)}>{letter}</span>)}
      </div>
      <div style={row}>
        <span style={chip}>{`s = "${example.s}"`}</span>
        <span style={chip}>{`k = ${example.k}`}</span>
      </div>
      <Digits text={trace.frames[0].value} label="Example digit string" />
      <output aria-label="Answer for this example">{`Answer: ${example.result}`}</output>
    </div>;
  }
  if (beat?.step) {
    const { step } = beat;
    const letters = run?.input?.s;
    const body = step.phase === 'convert' ? <ConvertBeat step={step} letters={letters} />
      : step.phase === 'transform' ? <TransformBeat step={step} />
        : <DoneBeat step={step} />;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p><strong>{step.message}</strong></p>
      {body}
    </div>;
  }
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>{beat?.narration}</p>
    {scene.id === 'expected-answer' && run && <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>}
  </div>;
}
