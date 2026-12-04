// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows each word of an input with its length, rule and rewritten form, then the joined answer.
function WordRows({ title }) {
  const { frames, result } = buildTrace({ title });
  const rows = frames[frames.length - 1].rows;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Words of this example">
      {rows.map((row, index) => <span key={index} style={chip}>{row.word} ({row.length}) → {row.result}</span>)}
    </div>
    <output aria-label="Answer for this example">{result}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Words so far">
      {(step.rows ?? []).map((row, index) => <span key={index} style={chip}>{row.word} → {row.result}</span>)}
    </div>
    <small>Title so far: {step.built}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a title of English words separated by single spaces. Output: the rebuilt title.</p>
    {run ? <WordRows title={run.input.title} /> : <p role="status">Enter a valid title to see the words.</p>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : 'Enter a valid title to see the answer.'}</output>
  </>;
  if (EDGE_SCENES[id]) return <>
    <p>{EDGE_SCENES[id].text}</p>
    <WordRows title={edgeExamples[EDGE_SCENES[id].key]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? ''}</p>;
}
