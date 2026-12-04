// Scenes for the guided story. Requirement scenes use authored examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const STATE_LABEL = ['unvisited', 'in progress', 'finished'];

// Runs the trace for one authored example and states the answer for it.
function ExampleAnswer({ example }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>numCourses {example.numCourses}</span>
      <span style={chip}>pairs {JSON.stringify(example.prerequisites)}</span>
    </div>
    <output aria-label="Answer for this example">{result ? 'Every course can be finished → true' : 'A loop blocks some course → false'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>{step.node !== null && step.node !== undefined ? `course ${step.node}` : 'no course selected'}{step.next !== null && step.next !== undefined ? ` → prerequisite ${step.next}` : ''}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Course states">
      {step.state.map((state, course) => <span key={course} style={chip}>{course}: {STATE_LABEL[state]}</span>)}
    </div>
    <div aria-label="Recursion path" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {step.stack.length ? step.stack.map((course, i) => <span key={`${course}-${i}`} style={chip}>{course}</span>) : <em>empty path</em>}
    </div>
    {step.result !== null && step.result !== undefined && <output aria-label="Result">{`Answer: ${step.result ? 'true' : 'false'}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: numCourses and prerequisite pairs. Output: true or false.</p>
    {run?.input && <ExampleAnswer example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'rule-prerequisites-first') return <>
    <p>{beat?.narration}</p>
    <ExampleAnswer example={edgeExamples.chain} />
  </>;
  if (id === 'edge-empty') return <p role="note">{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.example) return <>
    <p>{beat.narration}</p>
    <ExampleAnswer example={beat.example} />
  </>;
  return beat?.narration ? <p>{beat.narration}</p> : null;
}
