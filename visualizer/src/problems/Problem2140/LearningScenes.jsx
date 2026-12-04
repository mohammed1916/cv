// Scenes for the guided story. Each requirement scene shows its authored example; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, edgeSceneExample, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const activeChip = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// The questions as [points, brainpower] chips; an optional index is highlighted.
function QuestionRow({ questions, active = -1, skipped = [] }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Questions">
    {questions.map(([points, brain], index) => <span key={index} style={index === active ? activeChip : (skipped.includes(index) ? { ...chip, opacity: 0.6 } : chip)}>
      {index}: [{points}, {brain}]
    </span>)}
  </div>;
}

function ExampleAnswer({ questions }) {
  const trace = buildTrace({ questions });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <QuestionRow questions={questions} />
    <output aria-label="Answer for this example">{`Largest total: ${trace.result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the table after this operation.
function StepState({ step, questions }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Best points from question i onward">
      {step.best.map((value, index) => <span key={index} style={index === step.i ? activeChip : chip}>best[{index}] = {value}</span>)}
    </div>
    {questions && <QuestionRow questions={questions} active={step.i} />}
    {step.choice && <small>Choice at question {step.i}: {step.choice}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a list of questions, each [points, brainpower]. Output: the largest total points.</p>
    {run && <QuestionRow questions={run.input.questions} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{run.result}</output>}
  </>;
  if (id === 'requirement-rule') return <>
    <p>Each question either earns its points and locks out the next brainpower questions, or is skipped for nothing.</p>
    <ExampleAnswer questions={edgeExamples.chain} />
  </>;
  if (edgeSceneExample[id]) return <>
    <p>Example for this edge case:</p>
    <ExampleAnswer questions={edgeExamples[edgeSceneExample[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} questions={run?.input?.questions} />;
  return null;
}
