// Scenes for the guided story. Edge cases show their authored example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeExampleFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function WordRow({ words, label }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label={label}>
    {words.map((word, index) => <span key={`${word}-${index}`} style={chip}>{word}</span>)}
  </div>;
}

function Answer({ words }) {
  const { result } = buildTrace({ words });
  return <output aria-label="Answer for this example">{`Longest palindrome length: ${result}`}</output>;
}

// Trace beat for the implementation scenes: the state after this frame.
function StepState({ step }) {
  const rows = step.rows ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Word counts">
      {rows.length ? rows.map(row => <span key={row.word} style={chip}>{row.word} × {row.count} · {row.used}</span>) : <em>no words counted</em>}
    </div>
    <small>{`Length so far: ${step.length}${step.middle ? ' · a center word is available' : ''}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of two-letter lowercase words. Output: the longest palindrome length.</p>
    <WordRow words={run.input.words} label="Input words" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'pairs-rule') return <WordRow words={['ab', 'ba', 'aa']} label="Pairing example" />;
  if (id === 'edge-empty-input') return <p role="note">An empty list is rejected by the input check, so there is no example to show.</p>;
  const key = edgeExampleFor(id);
  if (key) return <>
    <WordRow words={edgeExamples[key].words} label="Edge example" />
    <Answer words={edgeExamples[key].words} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
