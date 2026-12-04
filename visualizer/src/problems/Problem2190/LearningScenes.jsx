// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows one authored example as its array with the key marked, plus the answer its trace gives.
function ExampleRow({ example }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {example.nums.map((v, i) => <span key={i} style={{ ...chip, fontWeight: v === example.key ? 700 : 400 }}>{v}</span>)}
    </div>
    <small>key {example.key}</small>
    <output aria-label="Answer for this example">{`Answer: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the tallies and leader after this step.
function StepState({ step }) {
  const tallies = [...(step.cnt ?? new Map()).entries()];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Follower tallies">
      {tallies.length ? tallies.map(([value, count]) => <span key={value} style={chip}>{value} → {count}</span>) : <em>no tallies yet</em>}
    </div>
    <small>leader {step.ans} with {step.best}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with nums and key. Output: the value that most often follows key.</p>
    {run && <ExampleRow example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'follow-rule') return <>
    <p>Only pairs whose left value is the key add to the tally.</p>
    <ExampleRow example={edgeExamples.zeroFollower} />
  </>;
  if (beat?.example) return <>
    <p>{beat.narration}</p>
    <ExampleRow example={beat.example} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'chosen-strategy') return <p>One pass, one tally map, one running leader.</p>;
  return <p>{beat?.narration ?? ''}</p>;
}
