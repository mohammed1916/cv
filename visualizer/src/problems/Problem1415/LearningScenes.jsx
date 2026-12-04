// Scenes for the guided story. Requirement and intuition scenes show fixed teaching inputs; implementation scenes show the trace beat.
import { examples, happyStrings } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// All valid strings of length n in order. The marked rank (1-based) gets an outline.
function StringList({ n, marked }) {
  const list = happyStrings(n);
  return <div aria-label={`All valid strings of length ${n}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {list.map((s, i) => <span key={s} style={{ ...chip, outline: i + 1 === marked ? '2px solid var(--text)' : 'none' }}>{i + 1}. {s}</span>)}
  </div>;
}

// Three equal blocks for the first letter of length n = 3: each block holds four strings.
function FirstLetterBlocks({ n }) {
  const letters = ['a', 'b', 'c'];
  const block = 2 ** (n - 1);
  return <div role="img" aria-label={`Three blocks of ${block} strings, one per first letter`} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
    {letters.map((letter, j) => <div key={letter} style={{ ...chip, textAlign: 'center' }}>
      {letter}: ranks {j * block + 1}–{(j + 1) * block}
    </div>)}
  </div>;
}

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  const { n, k, total, chars = [], options, block, chosen } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>length {n} · rank {k} of {total}</small>
    <code style={chip}>{chars.join('') || '(empty)'}</code>
    {options && <small>allowed letters {options.join(', ')} · block size {block}</small>}
    {chosen && <small>chosen letter {chosen}</small>}
  </div>;
}

function Answer({ value }) {
  return <output aria-label="Answer for this example">Answer: {value === '' ? 'empty string' : value}</output>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>This run: length n = {run.input.n}, rank k = {run.input.k}.</p>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result === '' ? '(empty string)' : run.result}</output>
  </>;
  if (id === 'rule-order') return <>
    <p>Length {examples.rule.n}, in order:</p>
    <StringList n={examples.rule.n} />
  </>;
  if (id === 'rule-no-repeat') return <>
    <p>Length {examples.rule.n}: every neighbouring pair differs, so no pair like aa appears.</p>
    <StringList n={examples.rule.n} />
  </>;
  if (id === 'rule-rank') return <>
    <p>Rank {examples.rule.k} of length {examples.rule.n} is the fourth string in the list.</p>
    <StringList n={examples.rule.n} marked={examples.rule.k} />
    <Answer value={happyStrings(examples.rule.n)[examples.rule.k - 1]} />
  </>;
  if (id === 'edge-length-one') return <>
    <p>Length {examples.singleLength.n}, rank {examples.singleLength.k}: every string is one letter.</p>
    <StringList n={examples.singleLength.n} marked={examples.singleLength.k} />
    <Answer value={happyStrings(examples.singleLength.n)[examples.singleLength.k - 1]} />
  </>;
  if (id === 'edge-length-one-beyond') return <>
    <p>Length {examples.singleLengthBeyond.n} has {happyStrings(examples.singleLengthBeyond.n).length} strings, so rank {examples.singleLengthBeyond.k} does not exist.</p>
    <StringList n={examples.singleLengthBeyond.n} />
    <Answer value="" />
  </>;
  if (id === 'edge-first-string') return <>
    <p>Length {examples.firstString.n}, rank {examples.firstString.k}.</p>
    <StringList n={examples.firstString.n} marked={examples.firstString.k} />
    <Answer value={happyStrings(examples.firstString.n)[examples.firstString.k - 1]} />
  </>;
  if (id === 'edge-last-string') return <>
    <p>Length {examples.lastString.n}, rank {examples.lastString.k}: the rank equals the total.</p>
    <StringList n={examples.lastString.n} marked={examples.lastString.k} />
    <Answer value={happyStrings(examples.lastString.n)[examples.lastString.k - 1]} />
  </>;
  if (id === 'edge-beyond-end') return <>
    <p>Length {examples.beyondEnd.n} has {happyStrings(examples.beyondEnd.n).length} strings, so rank {examples.beyondEnd.k} does not exist.</p>
    <StringList n={examples.beyondEnd.n} />
    <Answer value="" />
  </>;
  if (id === 'edge-longest') return <>
    <p>Length {examples.longest.n} is the longest allowed. Its total is {3 * 2 ** (examples.longest.n - 1)}, so rank {examples.longest.k} exists.</p>
    <Answer value="abcbabacbc" />
  </>;
  if (id === 'prefix-blocks') return <>
    <p>Length 3 split by first letter. Each block is contiguous.</p>
    <FirstLetterBlocks n={3} />
  </>;
  if (id === 'block-size') return <>
    <p>After one letter, a block of length 3 holds 4 strings, and every first-letter block has that size.</p>
    <FirstLetterBlocks n={3} />
  </>;
  if (id === 'skip-earlier-blocks') return <>
    <p>Rank 7 of length 3 falls in the second block. Subtract the first block's 4 strings, so the offset becomes 2 inside that block.</p>
    <FirstLetterBlocks n={3} />
  </>;
  if (id === 'enumerate-all') return <>
    <p>Length {examples.rule.n}, all strings listed by brute force:</p>
    <StringList n={examples.rule.n} marked={examples.rule.k} />
  </>;
  if (id === 'walk-until-rank') return <>
    <p>A depth-first walk for length {examples.rule.n} stops at leaf number {examples.rule.k}.</p>
    <StringList n={examples.rule.n} marked={examples.rule.k} />
  </>;
  if (id === 'letter-by-letter') return <>
    <p>Length {examples.firstString.n}, rank {examples.firstString.k}: one block choice per position.</p>
    <Answer value={happyStrings(examples.firstString.n)[examples.firstString.k - 1]} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>Chosen: letter by letter, using block sizes. The work is one step per position.</p>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
