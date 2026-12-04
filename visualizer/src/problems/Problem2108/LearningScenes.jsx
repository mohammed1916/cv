// Scenes for the guided story. Requirement scenes show authored examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows a word list and the answer the trace produces for it.
function Example({ words }) {
  const { result } = buildTrace({ words });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {words.map((word, index) => <span key={index} style={chip}>{word}</span>)}
    </div>
    <output aria-label="Answer for this example">{result === '' ? 'Answer: empty string' : `Answer: "${result}"`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the pointers and the words checked so far.
function StepState({ step }) {
  const { word, l, r, checked = [] } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {word && <small>word "{word}" · left {l} · right {r}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Words checked">
      {checked.length ? checked.map((row, index) => <span key={index} style={chip}>{row.word} → {row.verdict}</span>) : <em>no words rejected yet</em>}
    </div>
  </div>;
}

const EXAMPLE_SCENES = {
  'palindrome-rule': ['abcba'],
  'edge-one-letter-word': edgeExamples.single,
  'edge-even-length': edgeExamples.evenLength,
  'edge-odd-center': edgeExamples.oddCenter,
  'edge-first-pair-mismatch': edgeExamples.evenLength,
  'edge-late-mismatch': edgeExamples.lateMismatch,
  'edge-no-palindrome': edgeExamples.none,
  'edge-repeated-word': edgeExamples.repeated,
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of lowercase words. Output: the first word that reads the same both ways, or an empty string.</p>
    <Example words={run.input.words} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result === '' ? 'empty string' : `"${run.result}"`}</output>
  </>;
  if (EXAMPLE_SCENES[id]) return <>
    <Example words={EXAMPLE_SCENES[id]} />
  </>;
  if (id === 'edge-empty-input') return <p role="note">An empty array is rejected by the input check. The answer needs at least one word.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
