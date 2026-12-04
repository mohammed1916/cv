// Scenes for the guided story. Edge-case scenes use authored examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, edgeScenes } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const lit = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// The letters of s, with the window from l to r (inclusive) highlighted.
function Strip({ s, l, r }) {
  return <div aria-label="String with window" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...s].map((ch, i) => <span key={i} style={l !== undefined && i >= l && i <= r ? lit : chip}>{ch}</span>)}
  </div>;
}

function ExampleAnswer({ sceneId }) {
  const { example, text } = edgeScenes[sceneId];
  const input = edgeExamples[example];
  const trace = buildTrace(input);
  const last = trace.frames[trace.frames.length - 1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>s = "{input.s}", power {input.power}, modulo {input.modulo}, k {input.k}, target {input.hashValue}</small>
    <Strip s={input.s} l={last.l} r={last.r} />
    <p>{text}</p>
    <output aria-label="Answer for this example">{`Answer: "${trace.result}"`}</output>
  </div>;
}

// One implementation beat: the window the scan is on, its hash and the target.
function StepState({ step, s }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Strip s={s} l={step.l} r={step.r} />
    <small>window {step.l} to {step.r} · hash {step.h} · target {step.target}</small>
    {step.answer !== null && step.answer !== undefined && <output aria-label="Recorded answer">{`Recorded start index: ${step.answer}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a string s, a power, a modulus, a window length k and a target hash. Output: one substring.</p>
    {run && <small>s = "{run.input.s}", k {run.input.k}, target {run.input.hashValue}</small>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `"${run.result}"` : ''}</output>
  </>;
  if (id === 'hash-rule') return <>
    <p>Example: the whole string "abc" with power 1 and modulo 100 hashes to 1 + 2 + 3 = 6.</p>
    <Strip s={edgeExamples.wholeString.s} l={0} r={2} />
  </>;
  if (edgeScenes[id]) return <ExampleAnswer sceneId={id} />;
  if (beat?.step) return <StepState step={beat.step} s={run?.input?.s ?? ''} />;
  return null;
}
