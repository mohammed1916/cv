// Scenes for the guided story. Edge cases each have their own scene; implementation scenes draw from trace frames.
import { edgeExamples, answerFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// A small authored example: its words and the answer the trace produces for them.
function WordsExample({ words }) {
  const [groups, largest] = answerFor(words);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row}>{words.map((word, i) => <span key={`${word}-${i}`} style={chip}>{word}</span>)}</div>
    <output aria-label="Answer for this example">{`${groups} group(s), largest ${largest}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the words, their letter groups and the message of this step.
function StepState({ step }) {
  const rows = step.rows ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Words and groups">
      {rows.map((item, i) => <span key={`${item.word}-${i}`} style={chip}>{item.word} {item.letters ? `(${item.letters})` : ''} → group {item.group}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of words. Output: the number of groups and the size of the largest group.</p>
    <WordsExample words={run?.input?.words ?? edgeExamples.addRemove} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `[${run.result[0]}, ${run.result[1]}]` : ''}</output>
  </>;
  if (id === 'edit-rule') return <>
    <p>Adding, removing or replacing one letter links two words into one group.</p>
    <WordsExample words={edgeExamples.addRemove} />
  </>;
  if (id === 'edge-empty-rejected') return <p role="note">An empty array is rejected by the input check. Each word must have 1 to 8 distinct lowercase letters.</p>;
  if (id === 'edge-single-word') return <WordsExample words={edgeExamples.single} />;
  if (id === 'edge-same-letters') return <WordsExample words={edgeExamples.sameLetters} />;
  if (id === 'edge-replace-one' || id === 'edge-singleton-chain') return <WordsExample words={edgeExamples.replace} />;
  if (id === 'edge-add-one') return <WordsExample words={edgeExamples.addRemove} />;
  if (id === 'edge-separate') return <WordsExample words={edgeExamples.separate} />;
  if (id === 'edge-two-edits') return <WordsExample words={edgeExamples.shifted} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
