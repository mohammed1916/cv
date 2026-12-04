// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const taken = { ...chip, background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// A small row of the values 1..(largest + k): existing values, appended values, and free values left out.
function NumberRow({ example }) {
  const { frames } = buildTrace(example);
  const done = frames[frames.length - 1];
  const appended = new Set(done.picked);
  const existing = new Set(example.nums);
  const top = Math.max(...example.nums, ...done.picked);
  const cells = Array.from({ length: top }, (_, index) => index + 1);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>nums {JSON.stringify(example.nums)} · k = {example.k}</small>
    <div aria-label="Positive integers" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {cells.map(value => <span key={value} style={existing.has(value) ? taken : appended.has(value) ? { ...chip, border: '2px solid var(--text)' } : chip}>
        {value}{existing.has(value) ? ' taken' : appended.has(value) ? ' added' : ''}
      </span>)}
    </div>
  </div>;
}

function AnswerLine({ example }) {
  const { result } = buildTrace(example);
  return <output aria-label="Answer for this example">{`Minimal sum: ${result}`}</output>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>remaining {step.remaining} · running total {step.total}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Appended so far">
      {step.picked.length ? step.picked.map(value => <span key={value} style={chip}>{value}</span>) : <em>nothing appended yet</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: nums and k, given as JSON. Output: the minimal sum of k new positive integers that are absent from nums.</p>
    <NumberRow example={run?.input ?? edgeExamples.gapFill} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : buildTrace(edgeExamples.gapFill).result}</output>
  </>;
  if (id === 'append-rule') return <>
    <p>{beat?.narration}</p>
    <NumberRow example={edgeExamples.gapFill} />
  </>;
  if (id === 'edge-before-smallest' || id === 'edge-partial-gap') return <>
    <p>{beat?.narration}</p>
    <NumberRow example={edgeExamples.gapFill} />
    <AnswerLine example={edgeExamples.gapFill} />
  </>;
  if (id === 'edge-prefix' || id === 'edge-first-value-one') return <>
    <p>{beat?.narration}</p>
    <NumberRow example={edgeExamples.prefix} />
    <AnswerLine example={edgeExamples.prefix} />
  </>;
  if (id === 'edge-repeated') return <>
    <p>{beat?.narration}</p>
    <NumberRow example={edgeExamples.repeated} />
    <AnswerLine example={edgeExamples.repeated} />
  </>;
  if (id === 'edge-single-value') return <>
    <p>{beat?.narration}</p>
    <NumberRow example={edgeExamples.single} />
    <AnswerLine example={edgeExamples.single} />
  </>;
  if (id === 'edge-split-gap') return <>
    <p>{beat?.narration}</p>
    <NumberRow example={edgeExamples.split} />
    <AnswerLine example={edgeExamples.split} />
  </>;
  if (id === 'edge-tail-after-max') return <>
    <p>{beat?.narration}</p>
    <NumberRow example={edgeExamples.tail} />
    <AnswerLine example={edgeExamples.tail} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat) return <p>{beat.narration}</p>;
  return null;
}
