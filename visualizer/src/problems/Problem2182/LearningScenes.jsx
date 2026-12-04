// Scenes for the guided story. Requirement and intuition scenes show their narration; edge scenes show the authored input.
import { edgeExamples, EDGE_SCENES } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Example input and its answer for an edge-case scene.
function ExampleRow({ example }) {
  const { s, limit } = edgeExamples[example];
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>s = {s}</span>
      <span style={chip}>limit = {limit}</span>
    </div>
  </div>;
}

// Implementation beat: the state after this trace step.
function StepState({ step }) {
  const { count = [], result = '', activeLine } = step;
  const letters = count.map((n, i) => ({ letter: String.fromCharCode(97 + i), n })).filter(row => row.n > 0);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Letters left to place">
      {letters.length ? letters.map(row => <span key={row.letter} style={chip}>{row.letter} × {row.n}</span>) : <em>no letters left</em>}
    </div>
    <p>Built so far: <code>{result || '(empty)'}</code></p>
    {activeLine !== undefined && <small>pseudocode line {activeLine}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a string s of lowercase letters and an integer limit. Output: the largest valid string.</p>
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>s = {run.input.s}</span>
      <span style={chip}>limit = {run.input.limit}</span>
    </div>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (EDGE_SCENES[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleRow example={EDGE_SCENES[id]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'edge-empty-rejected') return <p role="note">{beat?.narration}</p>;
  return beat ? <p>{beat.narration}</p> : null;
}
