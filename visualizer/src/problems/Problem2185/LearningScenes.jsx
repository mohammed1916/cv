// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const hit = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// Each word with its leading prefix letters highlighted, and the verdict for that word.
function WordRows({ words, pref }) {
  return <ol aria-label="Words" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 6, justifyItems: 'center' }}>
    {words.map((word, i) => {
      const matches = word.startsWith(pref);
      return <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={matches ? hit : chip}>{word.slice(0, pref.length)}{word.slice(pref.length)}</span>
        <small>{matches ? 'counts' : 'no'}</small>
      </li>;
    })}
  </ol>;
}

// A worked example: the words, the prefix and the answer the trace produces for them.
function Example({ example, label }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>prefix <strong style={{ fontFamily: 'monospace' }}>{example.pref}</strong></small>
    <WordRows words={example.words} pref={example.pref} />
    <output aria-label={label}>{`Answer: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <output aria-label="Count so far">{`Count so far: ${step.ans}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a list of lowercase words and one lowercase prefix. Output: how many words begin with the prefix.</p>
    {run && <WordRows words={run.input.words} pref={run.input.pref} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'prefix-rule') return <>
    <p>A word counts when its first letters equal the prefix. In this example, "abc" counts and "ab" does not.</p>
    <Example example={edgeExamples.prefixLonger} label="Answer for this example" />
  </>;
  if (id === 'edge-prefix-longer' || id === 'edge-exact-word') return <>
    <p>Example: a word that is shorter than the prefix, and a word equal to the prefix.</p>
    <Example example={edgeExamples.prefixLonger} label="Answer for this example" />
  </>;
  if (id === 'edge-internal-fragment') return <>
    <p>Example: "cat" appears inside "xcat" but does not begin it.</p>
    <Example example={edgeExamples.internalFragment} label="Answer for this example" />
  </>;
  if (id === 'edge-duplicates') return <>
    <p>Example: the same word twice. Each copy is its own occurrence.</p>
    <Example example={edgeExamples.duplicates} label="Answer for this example" />
  </>;
  if (id === 'edge-single-word') return <>
    <p>Example: one word only.</p>
    <Example example={edgeExamples.single} label="Answer for this example" />
  </>;
  if (id === 'edge-no-match') return <>
    <p>Example: no word starts with the prefix.</p>
    <Example example={edgeExamples.noMatch} label="Answer for this example" />
  </>;
  if (id === 'edge-all-match' || id === 'edge-single-letter') return <>
    <p>Example: every word begins with the one-letter prefix.</p>
    <Example example={edgeExamples.allMatch} label="Answer for this example" />
  </>;
  if (id === 'compare-from-left' || id === 'stop-at-mismatch' || id === 'count-every-hit') return <>
    <p>Compare "pay" with the prefix "pa" from the left. The first two letters match, so the word counts.</p>
    <WordRows words={['pay', 'pun']} pref="pa" />
  </>;
  if (id === 'slice-each-word' || id === 'character-loop' || id === 'builtin-startswith') return <>
    <p>Each approach answers the same question for "cabin" and the prefix "ca".</p>
    <WordRows words={['cabin']} pref="ca" />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>The chosen method slices each word to the prefix length, compares it, and adds one on a match.</p>
    <Example example={edgeExamples.allMatch} label="Answer for this example" />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? ''}</p>;
}
