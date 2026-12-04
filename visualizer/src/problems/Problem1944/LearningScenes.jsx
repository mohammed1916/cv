// Scenes for the guided story. Edge-case and rule scenes show a fixed example; implementation scenes show the trace beat.
import { sceneExample } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Heights on top, counts underneath, so each count can be checked against its person.
function ExampleRow({ heights, answer }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Heights">
      {heights.map((h, i) => <span key={i} style={chip}>[{i}] {h}</span>)}
    </div>
    <div style={row} aria-label="Visible counts">
      {answer.map((count, i) => <span key={i} style={chip}>[{i}] sees {count}</span>)}
    </div>
  </div>;
}

// Trace beat for the implementation scenes: the stack and the counts after this operation.
function StepState({ step, heights }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Stack, bottom to top">
      {step.stack.length ? step.stack.map((idx, k) => <span key={k} style={chip}>[{idx}] h={heights[idx]}</span>) : <em>empty stack</em>}
    </div>
    <div style={row} aria-label="Counts so far">
      {step.answer.map((count, i) => <span key={i} style={chip}>[{i}] {count}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} heights={run.input.heights} />;
  if (id === 'input-output') return <>
    <p>Input: a queue of distinct heights, given as JSON. Output: one count per person.</p>
    <ExampleRow heights={run.input.heights} answer={run.result} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the counts are:</p>
    <output aria-label="Expected answer">{run.result.join(', ')}</output>
  </>;
  if (id === 'edge-distinct') return <p role="note">Heights must be distinct. The parser rejects a queue with a repeated height.</p>;
  const example = sceneExample(id);
  if (example) return <>
    <ExampleRow heights={example.heights} answer={example.answer} />
    {id === 'edge-no-right' && <p>The last person, at index {example.heights.length - 1}, has a count of {example.answer[example.answer.length - 1]}.</p>}
  </>;
  return null;
}
