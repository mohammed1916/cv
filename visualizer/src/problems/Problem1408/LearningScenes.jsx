// Scenes for the guided story. Pictures are drawn from the same run the walkthrough uses, or from fixed authored inputs.
import { edgeExamples, containedWords } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Authored pair for the teaching scenes: "ash" sits inside "flash".
const PAIR = ['ash', 'flash'];

// Chip highlights. testing = the word being checked, container = the word it may sit in,
// kept = recorded in the answer, dim = not part of this check.
const WORD_STATE = {
  testing: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  container: { border: '2px solid var(--primary)', fontWeight: 700 },
  kept: { border: '2px solid var(--primary)', fontWeight: 700 },
  dim: { opacity: 0.45 },
};

// One chip per word, with its input index underneath. states[k] picks the highlight for word k.
function WordRow({ words, states = [] }) {
  return <div aria-label="Words" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
    {words.map((word, k) => <div key={`${word}-${k}`} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
      <span style={{ ...chip, ...WORD_STATE[states[k]] }}>{word}</span>
      <small>{k}</small>
    </div>)}
  </div>;
}

// The letters of one word, with the letters from index `from` up to (not including) `to` highlighted.
function Spelled({ word, from, to }) {
  return <div aria-label={`${word} with the matching part highlighted`} style={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
    {[...word].map((letter, k) => <span key={k} style={{ ...chip, padding: '2px 6px', ...(k >= from && k < to ? WORD_STATE.testing : {}) }}>{letter}</span>)}
  </div>;
}

// Where the shorter word sits inside the longer one: at the start, in the middle, at the end, or not at all.
function placement(short, long) {
  if (short === long) return 'same';
  const at = long.indexOf(short);
  if (at < 0) return 'no';
  if (at === 0) return 'start';
  if (at + short.length === long.length) return 'end';
  return 'middle';
}

// Grid of ordered pairs: rows are the word being tested, columns the word it may sit inside.
// The diagonal is a self pair, marked "-". `current` is the [row, column] under test.
function PairTable({ words, valueAt, current = [] }) {
  return <table aria-label="Pairs" style={{ borderCollapse: 'collapse', color: 'var(--text)', margin: '8px 0' }}>
    <thead><tr><th style={chip}>word \ inside</th>{words.map((w, c) => <th key={c} style={chip}>{w}</th>)}</tr></thead>
    <tbody>{words.map((w, r) => <tr key={r}>
      <th style={chip}>{w}</th>
      {words.map((_, c) => {
        const here = current[0] === r && current[1] === c;
        const value = r === c ? '-' : (valueAt(r, c) ?? '');
        const hit = value !== '' && value !== '-' && value !== 'no';
        return <td key={c} style={{ ...chip, minWidth: 48, textAlign: 'center', borderWidth: here ? 2 : 1, borderColor: here ? 'var(--primary)' : 'var(--border)', background: hit ? 'var(--surface2)' : 'transparent', fontWeight: hit ? 700 : 400 }}>{value}</td>;
      })}
    </tr>)}</tbody>
  </table>;
}

// Verdicts for every pair checked up to and including this step, keyed by "row,column".
function verdictsUpTo(run, step) {
  const verdicts = {};
  const upto = run.frames.indexOf(step);
  for (let k = 0; k <= upto; k++) {
    const f = run.frames[k];
    const s = f.snapshot;
    if ((f.phase === 'compare' || f.phase === 'found') && s.i != null && s.j != null) verdicts[`${s.i},${s.j}`] = s.inside ? 'yes' : 'no';
  }
  return verdicts;
}

const firstFrame = (run, phase) => run.frames.find(f => f.phase === phase);

function Answer({ words }) {
  return <output aria-label="Answer for this example">{words.length ? `Answer: ${words.map(w => `"${w}"`).join(', ')}` : 'Answer: empty list'}</output>;
}

// Edge-case scene body: the example words, every pair's placement, and the answer the solver gives.
function Edge({ example, highlight = [] }) {
  const words = example.words;
  const answer = containedWords(words);
  const focus = highlight[0];
  const containers = focus ? words.filter(w => w !== focus && w.includes(focus)).length : 0;
  return <>
    <WordRow words={words} states={words.map(w => (highlight.includes(w) ? 'container' : undefined))} />
    <PairTable words={words} valueAt={(r, c) => placement(words[r], words[c])} />
    {focus && <small>{focus} sits inside {containers} longer {containers === 1 ? 'word' : 'words'}, but it is recorded only once.</small>}
    <Answer words={answer} />
  </>;
}

// Trace beat for the implementation scenes: the words under test, the pair grid so far, and the answer so far.
function StepState({ step, run }) {
  const { answer = [], i = null, j = null } = step.snapshot ?? {};
  const words = run.input;
  const states = words.map((w, k) => (k === i ? 'testing' : k === j ? 'container' : answer.includes(w) ? 'kept' : undefined));
  const verdicts = verdictsUpTo(run, step);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <WordRow words={words} states={states} />
    <PairTable words={words} valueAt={(r, c) => verdicts[`${r},${c}`]} current={[i, j]} />
    {i !== null && j !== null && <small>word index {i} checked against word index {j}</small>}
    <output aria-label="Answer so far">{answer.length ? `Answer so far: ${answer.map(w => `"${w}"`).join(', ')}` : 'Answer so far: empty'}</output>
  </div>;
}

// One pair test from the run: the row word, the container word, and the grid of verdicts so far.
function PairStep({ run, step }) {
  const { i, j } = step.snapshot;
  const words = run.input;
  const verdicts = verdictsUpTo(run, step);
  return <>
    <WordRow words={words} states={words.map((_, k) => (k === i ? 'testing' : k === j ? 'container' : undefined))} />
    <p role="status">{step.message}</p>
    <PairTable words={words} valueAt={(r, c) => verdicts[`${r},${c}`]} current={[i, j]} />
  </>;
}

// A letter-by-letter scan: the shorter word slides across the longer one; the letters compared at each start are highlighted.
function SlidingWindow({ short, long }) {
  const letters = [...long];
  const starts = letters.length - short.length + 1;
  return <div aria-label={`Letter-by-letter scan of ${short} across ${long}`} style={{ display: 'grid', gap: 6, justifyItems: 'start' }}>
    {Array.from({ length: starts }, (_, s) => {
      let mismatch = -1;
      for (let k = 0; k < short.length; k++) {
        if (short[k] !== letters[s + k]) { mismatch = k; break; }
      }
      const lastCompared = mismatch === -1 ? short.length - 1 : mismatch;
      return <div key={s} style={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
        <small style={{ minWidth: 64 }}>start {s}</small>
        {letters.map((letter, k) => {
          const inside = k >= s && k < s + short.length;
          const compared = inside && k - s <= lastCompared;
          return <span key={k} style={{ ...chip, padding: '2px 6px', opacity: inside ? 1 : 0.5, ...(compared ? WORD_STATE.testing : {}) }}>{letter}</span>;
        })}
        <small>{mismatch === -1 ? 'every letter matches' : `stops at letter ${mismatch + 1}`}</small>
      </div>;
    })}
  </div>;
}

// Every proper substring of a word (all parts except the whole word), without repeats, shortest first.
function properSubstrings(word) {
  const found = new Set();
  for (let a = 0; a < word.length; a++) {
    for (let b = a + 1; b <= word.length; b++) {
      if (b - a < word.length) found.add(word.slice(a, b));
    }
  }
  return [...found].sort((x, y) => x.length - y.length || (x < y ? -1 : x > y ? 1 : 0));
}

const COST = [
  ['Pairwise built-in check', 'O(n² · L)', 'Short code, one loop per pair'],
  ['Letter-by-letter scan', 'O(n² · L²)', 'Simple idea, but more steps per pair'],
  ['Set of substrings', 'O(n · L²) build', 'Faster to query, but extra memory and more code'],
];

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 10 distinct lowercase words. Output: the words that sit inside a different word of the array.</p>
    <WordRow words={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <WordRow words={run.input} states={run.input.map(w => (run.result.includes(w) ? 'kept' : 'dim'))} />
    <Answer words={run.result} />
  </>;
  if (id === 'substring-rule') {
    const at = PAIR[1].indexOf(PAIR[0]);
    return <>
      <p>A word qualifies when it appears anywhere inside a different word.</p>
      <WordRow words={PAIR} states={['testing', 'container']} />
      <Spelled word={PAIR[1]} from={at} to={at + PAIR[0].length} />
      <small>{PAIR[0]} sits at letters {at + 1} to {at + PAIR[0].length} of {PAIR[1]}.</small>
    </>;
  }
  if (id === 'distinct-rule') {
    const pair = ['tea', 'steam'];
    return <>
      <p>A word is never compared with itself. Only different entries are checked against each other.</p>
      <PairTable words={pair} valueAt={(r, c) => placement(pair[r], pair[c])} />
      <small>The diagonal cells are self pairs, marked "-", and the check skips them.</small>
    </>;
  }
  if (id === 'edge-no-match') return <Edge example={edgeExamples.noMatch} />;
  if (id === 'edge-lone-word') return <Edge example={edgeExamples.lone} />;
  if (id === 'edge-several-lengths') return <Edge example={edgeExamples.lengths} />;
  if (id === 'edge-equal-length') return <Edge example={edgeExamples.equalLength} />;
  if (id === 'edge-one-container') return <Edge example={edgeExamples.oneContainer} highlight={['an']} />;
  if (id === 'edge-positions') return <Edge example={edgeExamples.positions} />;
  if (id === 'edge-max-length') return <Edge example={edgeExamples.maxLength} />;
  if (id === 'pair-check') {
    const step = firstFrame(run, 'compare');
    if (!step) return <>
      <WordRow words={run.input} />
      <p role="status">No pair is tested for a single word.</p>
    </>;
    return <PairStep run={run} step={step} />;
  }
  if (id === 'stop-early') {
    const found = firstFrame(run, 'found');
    if (!found) return <>
      <WordRow words={run.input} />
      <p role="status">No word is contained in another here, so no inner loop stops early.</p>
    </>;
    const { i, j } = found.snapshot;
    const skipped = run.input.slice(j + 1);
    const verdicts = verdictsUpTo(run, found);
    return <>
      <WordRow words={run.input} states={run.input.map((_, k) => (k === i ? 'testing' : k === j ? 'container' : k > j ? 'dim' : undefined))} />
      <PairTable words={run.input} valueAt={(r, c) => verdicts[`${r},${c}`]} current={[i, j]} />
      <small>{skipped.length ? `Columns after ${run.input[j]} are skipped for ${run.input[i]}: ${skipped.join(', ')}.` : `${run.input[j]} is the last column, so nothing is skipped.`}</small>
    </>;
  }
  if (id === 'why-direction') {
    const step = firstFrame(run, 'found') ?? firstFrame(run, 'compare');
    const [short, long] = step ? [run.input[step.snapshot.i], run.input[step.snapshot.j]] : PAIR;
    const forward = long.includes(short);
    const backward = short.includes(long);
    return <>
      <WordRow words={[short, long]} states={['testing', 'container']} />
      <p>Asked: is "{short}" inside "{long}"? <output>{forward ? 'Yes' : 'No'}</output></p>
      <p>Reversed: is "{long}" inside "{short}"? <output>{backward ? 'Yes' : 'No'}</output></p>
      <small>The solver asks only the first question, words[j].includes(words[i]).</small>
    </>;
  }
  if (id === 'pairwise') {
    const words = run.input;
    return <>
      <PairTable words={words} valueAt={(r, c) => placement(words[r], words[c])} />
      <small>{words.length} words give {words.length * (words.length - 1)} ordered pairs to check, one for each off-diagonal cell.</small>
    </>;
  }
  if (id === 'manual-scan') {
    const found = firstFrame(run, 'found');
    const [short, long] = found ? [run.input[found.snapshot.i], run.input[found.snapshot.j]] : PAIR;
    return <>
      <p>The shorter word slides across the longer one. Highlighted letters are compared before the window stops.</p>
      <SlidingWindow short={short} long={long} />
    </>;
  }
  if (id === 'substring-set') {
    const source = run.input.reduce((a, w) => (w.length > a.length ? w : a), '');
    const subs = properSubstrings(source);
    const listed = new Set(run.input);
    const matched = subs.filter(s => listed.has(s)).length;
    return <>
      <p>Proper substrings of "{source}":</p>
      <div aria-label="Substring set" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', maxWidth: 560 }}>
        {subs.map(s => <span key={s} style={{ ...chip, ...(listed.has(s) ? WORD_STATE.kept : {}) }}>{s}</span>)}
      </div>
      <small>{matched} of {subs.length} substrings are also words in the list, so a set lookup can find them.</small>
    </>;
  }
  if (id === 'chosen-strategy') return <table aria-label="Approach costs" style={{ borderCollapse: 'collapse', color: 'var(--text)' }}>
    <thead><tr><th style={chip}>Approach</th><th style={chip}>Cost</th><th style={chip}>Trade-off</th></tr></thead>
    <tbody>{COST.map(([name, cost, note], index) => <tr key={name}>
      <td style={{ ...chip, ...(index === 0 ? WORD_STATE.kept : {}) }}>{name}{index === 0 ? ' (chosen)' : ''}</td>
      <td style={chip}>{cost}</td>
      <td style={chip}>{note}</td>
    </tr>)}</tbody>
  </table>;
  if (beat?.step) return <StepState step={beat.step} run={run} />;
  if (beat?.narration) return <p role="status">{beat.narration}</p>;
  return null;
}
