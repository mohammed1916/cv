// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active) => ({
  fontFamily: 'monospace', padding: '3px 8px', border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  borderRadius: 6, background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)', color: 'var(--text)',
});

// The expression as characters, with the plus sign highlighted.
function Expression({ text, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...text].map((ch, i) => <span key={i} style={chip(ch === '+')}>{ch}</span>)}
  </div>;
}

// The answer for one traced example, shown as the smallest value and the placement that reaches it.
function ExampleAnswer({ expression }) {
  const traced = buildTrace({ expression });
  const best = traced.frames.at(-1);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Expression text={expression} label="Example expression" />
    <output aria-label="Example answer">{`${traced.result} = ${best.value}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the placement tried by this operation and the best so far.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.shown && <Expression text={step.shown} label="Candidate placement" />}
    <output aria-label="Best so far">{step.best ? `Best so far: ${step.best}` : 'No candidate yet'}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The expression is read from JSON. Digits 1 to 9 sit on each side of one plus sign.</p>
    <Expression text={run.input.expression} label="Input expression" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'placement-rule') return <>
    <p>The parentheses open before the plus sign and close after it.</p>
    <ExampleAnswer expression={edgeExamples.outsideFactors} />
  </>;
  if (id === 'edge-shortest-input') return <ExampleAnswer expression={edgeExamples.shortest} />;
  if (id === 'edge-longest-input') return <ExampleAnswer expression={edgeExamples.longest} />;
  if (id === 'edge-one-digit-side') return <ExampleAnswer expression={edgeExamples.oneDigitSide} />;
  if (id === 'edge-equal-length-operands') return <ExampleAnswer expression={edgeExamples.shortest} />;
  if (id === 'edge-no-outside-left' || id === 'edge-no-outside-right') return <ExampleAnswer expression={edgeExamples.outsideFactors} />;
  if (id === 'edge-tie') return <ExampleAnswer expression={edgeExamples.tie} />;
  if (id === 'edge-several-right-cuts') return <ExampleAnswer expression={edgeExamples.severalRightCuts} />;
  if (id === 'placement-intuition' || id === 'outside-factors' || id === 'sum-in-middle') return <>
    <p>The enclosed sum is the plus sign's two numbers, and the outside digits multiply it.</p>
    <ExampleAnswer expression={edgeExamples.outsideFactors} />
  </>;
  if (id === 'try-every-placement' || id === 'scan-left-then-right' || id === 'local-guess' || id === 'chosen-enumeration') return <>
    <p>Every left cut and right cut is a candidate. The smallest value is kept.</p>
    <ExampleAnswer expression={edgeExamples.severalRightCuts} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
