// Scenes for the guided story. Text beats keep their narration; each non-text scene adds a visual drawn from the run data or the authored teaching inputs.
import { examples, happyStrings } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const small = { color: 'var(--text)', fontSize: 13 };
const tile = { display: 'inline-grid', placeItems: 'center', minWidth: 34, height: 34, padding: '0 6px', boxSizing: 'border-box', fontFamily: 'monospace', fontWeight: 700, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const column = { display: 'grid', gap: 8, justifyItems: 'center', width: '100%' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', alignItems: 'center' };

// One letter cell. `on` outlines the letter that matters, `off` dims it, and `empty` draws a dashed slot not yet filled.
function Letter({ ch, on = false, off = false, empty = false }) {
  return <span style={{ ...tile, border: on ? '2px solid var(--primary)' : tile.border, opacity: off ? 0.35 : 1, borderStyle: empty ? 'dashed' : 'solid', background: empty ? 'transparent' : tile.background }}>{empty ? '' : ch}</span>;
}

function LetterRow({ s, on = false, off = false }) {
  return <span role="img" aria-label={s} style={{ display: 'inline-flex', gap: 3 }}>
    {[...s].map((ch, i) => <Letter key={i} ch={ch} on={on} off={off} />)}
  </span>;
}

// Every valid string of length n as a card with its rank. The marked rank is outlined; faded(rank) dims a card.
function StringCards({ n, marked, faded = () => false }) {
  const list = happyStrings(n);
  return <div role="img" aria-label={`All valid strings of length ${n}`} style={row}>
    {list.map((s, i) => {
      const rank = i + 1;
      return <div key={s} style={{ display: 'grid', gap: 3, justifyItems: 'center', padding: 6, borderRadius: 8, border: rank === marked ? '2px solid var(--primary)' : '1px solid var(--border)', opacity: faded(rank) ? 0.35 : 1 }}>
        <small style={small}>{rank}</small>
        <LetterRow s={s} />
      </div>;
    })}
  </div>;
}

// A bar for all ranks 1 to total. `from` and `to` (1-based, inclusive) shade a range; the marker sits on rank k.
function RankLine({ total, k, from, to }) {
  const pct = v => `${(v / total) * 100}%`;
  return <div style={{ ...column, margin: '6px 0' }}>
    <div role="img" aria-label={`Ranks 1 to ${total}; rank ${k} is marked`} style={{ position: 'relative', width: '100%', height: 36, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)' }}>
      {from !== undefined && <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(from - 1), width: pct(to - from + 1), background: 'var(--primary)', opacity: 0.35, borderRadius: 6 }} />}
      <div style={{ position: 'absolute', top: -4, bottom: -4, left: pct(k - 1), width: 3, background: 'var(--text)' }} />
    </div>
    <small style={small}>Ranks 1 to {total}. The marker is rank {k}.</small>
  </div>;
}

// A dashed slot for a rank that does not exist.
function MissingRank({ k, total }) {
  return <div style={row}>
    <span style={{ ...tile, borderStyle: 'dashed', background: 'transparent', padding: '0 12px' }}>rank {k}: no string</span>
    <small style={small}>only {total} exist</small>
  </div>;
}

// Valid strings of length 3 grouped by first letter: each group is one contiguous block of ranks.
function FirstLetterBlocks({ n = 3, subBlocks = false }) {
  const list = happyStrings(n).map((s, i) => ({ s, rank: i + 1 }));
  return <div role="img" aria-label={`Valid strings of length ${n} split into blocks by first letter`} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, width: '100%' }}>
    {['a', 'b', 'c'].map(first => {
      const group = list.filter(x => x.s[0] === first);
      return <div key={first} style={{ ...column, border: '1px solid var(--border)', borderRadius: 8, padding: 6 }}>
        <small style={small}>{first} block: ranks {group[0].rank}–{group.at(-1).rank}</small>
        {subBlocks && <small style={small}>Each second letter takes {group.length / 2} of them.</small>}
        {group.map(({ s, rank }) => <div key={s} style={{ ...small, display: 'flex', gap: 6, alignItems: 'center' }}>
          <span>{rank}.</span><LetterRow s={s} />
        </div>)}
      </div>;
    })}
  </div>;
}

// Which letter may follow which: a row is the previous letter, a column the next one. Equal neighbours are never allowed.
function TransitionGrid() {
  const letters = ['a', 'b', 'c'];
  return <div role="img" aria-label="Allowed next letter after each previous letter" style={{ display: 'grid', gridTemplateColumns: 'auto repeat(3, 56px)', gap: 4, justifyContent: 'center', alignItems: 'center' }}>
    <span />
    {letters.map(c => <small key={`head-${c}`} style={{ ...small, textAlign: 'center' }}>then {c}</small>)}
    {letters.map(prev => [
      <small key={`row-${prev}`} style={small}>after {prev}</small>,
      ...letters.map(next => {
        const ok = prev !== next;
        return <span key={`${prev}${next}`} style={{ ...tile, minWidth: 0, width: 56, borderStyle: ok ? 'solid' : 'dashed', opacity: ok ? 1 : 0.4 }}>{ok ? 'yes' : 'no'}</span>;
      }),
    ])}
  </div>;
}

// Count of valid strings for each length n: each extra letter doubles the count after the first step (3 * 2^(n-1)).
function GrowthBars({ upto, highlight }) {
  const counts = Array.from({ length: upto }, (_, i) => ({ n: i + 1, count: 3 * 2 ** i }));
  const max = counts.at(-1).count;
  return <div style={column}>
    {counts.map(({ n, count }) => <div key={n} style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: 8, width: '100%', alignItems: 'center' }}>
      <small style={small}>n = {n}: {count} strings</small>
      <div style={{ height: 18, width: `${Math.max(2, (count / max) * 100)}%`, background: 'var(--primary)', opacity: n === highlight ? 1 : 0.4, borderRadius: 4 }} />
    </div>)}
  </div>;
}

// Depth-first walk over the leaves of length n, grouped by first letter. Leaves up to rank k are visited; later leaves stay faded.
function LeafTree({ n, k }) {
  const leaves = happyStrings(n);
  return <div role="img" aria-label={`Leaves of length ${n}; the walk stops at leaf ${k}`} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10, width: '100%' }}>
    {['a', 'b', 'c'].map(first => <div key={first} style={column}>
      <Letter ch={first} />
      <div style={row}>
        {leaves.filter(s => s[0] === first).map(leaf => {
          const rank = leaves.indexOf(leaf) + 1;
          return <div key={leaf} style={{ display: 'grid', justifyItems: 'center', gap: 3, padding: 4, borderRadius: 6, border: rank === k ? '2px solid var(--primary)' : '1px solid var(--border)', opacity: rank <= k ? 1 : 0.35 }}>
            <small style={small}>leaf {rank}</small>
            <LetterRow s={leaf} />
          </div>;
        })}
      </div>
    </div>)}
  </div>;
}

// One position per letter. The block size is the number of strings each choice at that position covers.
function BlockChoices({ n, k }) {
  const answer = buildTrace({ n, k }).result;
  return <div style={row}>
    {Array.from({ length: n }, (_, i) => <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
      <small style={small}>position {i + 1}</small>
      <Letter ch={answer[i]} on />
      <small style={small}>block size {2 ** (n - 1 - i)}</small>
    </div>)}
  </div>;
}

// Relative work for the three approaches on the longest teaching input: strings listed, leaves visited, or position steps.
function StrategyCompare({ n, k }) {
  const total = 3 * 2 ** (n - 1);
  const rows = [
    { label: 'List every string', steps: total, text: `lists ${total} strings` },
    { label: 'Walk to the k-th leaf', steps: k, text: `visits up to ${k} leaves` },
    { label: 'Letter by letter', steps: n, text: `${n} position steps` },
  ];
  return <div style={column}>
    {rows.map(r => <div key={r.label} style={{ display: 'grid', gridTemplateColumns: '170px 1fr', gap: 8, width: '100%', alignItems: 'center' }}>
      <small style={small}>{r.label}</small>
      <div>
        <div style={{ height: 18, width: `${Math.max(2, (r.steps / total) * 100)}%`, background: 'var(--primary)', borderRadius: 4 }} />
        <small style={small}>{r.text}</small>
      </div>
    </div>)}
  </div>;
}

// Input and output flow for the current run: the two numbers go in, and the letters of the answer come out.
function InputFlow({ run }) {
  return <div style={row}>
    <span style={tile}>n = {run.input.n}</span>
    <span style={tile}>k = {run.input.k}</span>
    <span aria-hidden="true" style={small}>→</span>
    {run.result === ''
      ? <Letter empty />
      : <LetterRow s={run.result} />}
  </div>;
}

// Answer slots: one per letter of the length n, filled with the letters of this run's result.
function AnswerSlots({ run }) {
  return <div style={row} aria-label="Answer letters for this run">
    {Array.from({ length: run.input.n }, (_, i) => <Letter key={i} ch={run.result[i]} empty={i >= run.result.length} on={i < run.result.length} />)}
  </div>;
}

function Answer({ value }) {
  return <output aria-label="Answer for this example">Answer: {value === '' ? 'empty string' : value}</output>;
}

// Trace beat for the implementation scenes: the rank bar, the letters so far, and the options at this position.
function StepState({ step }) {
  const { n, k, total, chars = [], options, block, offset, chosen } = step.snapshot ?? {};
  const base = options && block != null && offset != null ? k - 1 - offset : 0;
  const chosenIndex = options && chosen ? options.indexOf(chosen) : -1;
  let range;
  if (options && block != null) {
    range = chosenIndex >= 0
      ? { from: base + chosenIndex * block + 1, to: base + (chosenIndex + 1) * block }
      : { from: base + 1, to: base + options.length * block };
  }
  return <div style={column}>
    <p><strong>{step.message}</strong></p>
    {k > total
      ? <MissingRank k={k} total={total} />
      : <RankLine total={total} k={k} from={range?.from} to={range?.to} />}
    <div style={row} aria-label="Letters built so far">
      {Array.from({ length: n }, (_, i) => <Letter key={i} ch={chars[i]} empty={i >= chars.length} on={i === chars.length - 1} />)}
    </div>
    {options && <div style={row} aria-label="Allowed letters at this position">
      {options.map(letter => <Letter key={letter} ch={letter} on={letter === chosen} off={Boolean(chosen) && letter !== chosen} />)}
    </div>}
    {options && block != null && <small style={small}>Each allowed letter starts a block of {block} strings.</small>}
    {chosen && <small style={small}>Chosen letter {chosen}.</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>This run: length n = {run.input.n}, rank k = {run.input.k}.</p>
    <InputFlow run={run} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <AnswerSlots run={run} />
    <output aria-label="Expected answer">{run.result === '' ? '(empty string)' : run.result}</output>
  </>;
  if (id === 'rule-order') return <>
    <p>Length {examples.rule.n}, in order:</p>
    <StringCards n={examples.rule.n} />
  </>;
  if (id === 'rule-no-repeat') return <>
    <p>Length {examples.rule.n}: every neighbouring pair differs, so no pair like aa appears.</p>
    <TransitionGrid />
  </>;
  if (id === 'rule-rank') return <>
    <p>Rank {examples.rule.k} of length {examples.rule.n} is the fourth string in the list.</p>
    <StringCards n={examples.rule.n} marked={examples.rule.k} />
    <Answer value={happyStrings(examples.rule.n)[examples.rule.k - 1]} />
  </>;
  if (id === 'edge-length-one') return <>
    <p>Length {examples.singleLength.n}, rank {examples.singleLength.k}: every string is one letter.</p>
    <StringCards n={examples.singleLength.n} marked={examples.singleLength.k} />
    <Answer value={happyStrings(examples.singleLength.n)[examples.singleLength.k - 1]} />
  </>;
  if (id === 'edge-length-one-beyond') return <>
    <p>Length {examples.singleLengthBeyond.n} has {happyStrings(examples.singleLengthBeyond.n).length} strings, so rank {examples.singleLengthBeyond.k} does not exist.</p>
    <StringCards n={examples.singleLengthBeyond.n} />
    <MissingRank k={examples.singleLengthBeyond.k} total={happyStrings(examples.singleLengthBeyond.n).length} />
    <Answer value="" />
  </>;
  if (id === 'edge-first-string') return <>
    <p>Length {examples.firstString.n}, rank {examples.firstString.k}.</p>
    <StringCards n={examples.firstString.n} marked={examples.firstString.k} />
    <RankLine total={happyStrings(examples.firstString.n).length} k={examples.firstString.k} />
    <Answer value={happyStrings(examples.firstString.n)[examples.firstString.k - 1]} />
  </>;
  if (id === 'edge-last-string') return <>
    <p>Length {examples.lastString.n}, rank {examples.lastString.k}: the rank equals the total.</p>
    <StringCards n={examples.lastString.n} marked={examples.lastString.k} />
    <RankLine total={happyStrings(examples.lastString.n).length} k={examples.lastString.k} />
    <Answer value={happyStrings(examples.lastString.n)[examples.lastString.k - 1]} />
  </>;
  if (id === 'edge-beyond-end') return <>
    <p>Length {examples.beyondEnd.n} has {happyStrings(examples.beyondEnd.n).length} strings, so rank {examples.beyondEnd.k} does not exist.</p>
    <StringCards n={examples.beyondEnd.n} />
    <MissingRank k={examples.beyondEnd.k} total={happyStrings(examples.beyondEnd.n).length} />
    <Answer value="" />
  </>;
  if (id === 'edge-longest') {
    const longest = buildTrace(examples.longest).result;
    const total = 3 * 2 ** (examples.longest.n - 1);
    return <>
      <p>Length {examples.longest.n} is the longest allowed. Its total is {total}, so rank {examples.longest.k} exists.</p>
      <RankLine total={total} k={examples.longest.k} />
      <LetterRow s={longest} />
      <Answer value={longest} />
    </>;
  }
  if (id === 'prefix-blocks') return <>
    <p>Length 3 split by first letter. Each block is contiguous.</p>
    <FirstLetterBlocks n={3} />
  </>;
  if (id === 'block-size') return <>
    <p>After one letter, a block of length 3 holds 4 strings, and every first-letter block has that size.</p>
    <FirstLetterBlocks n={3} subBlocks />
  </>;
  if (id === 'skip-earlier-blocks') {
    const demo = { n: 3, k: 7 };
    const block = 2 ** (demo.n - 1);
    const offset = demo.k - 1;
    const skipped = Math.floor(offset / block) * block;
    const total = 3 * block;
    return <>
      <p>Rank {demo.k} of length {demo.n} falls in the second block. Subtract the first block's {skipped} strings, so the offset becomes {offset - skipped} inside that block.</p>
      <StringCards n={demo.n} marked={demo.k} faded={rank => rank <= skipped} />
      <RankLine total={total} k={demo.k} from={skipped + 1} to={skipped + block} />
    </>;
  }
  if (id === 'enumerate-all') return <>
    <p>Length {examples.rule.n}, all strings listed by brute force:</p>
    <StringCards n={examples.rule.n} marked={examples.rule.k} />
    <p>The list grows with length, as the count of strings shows:</p>
    <GrowthBars upto={6} highlight={examples.rule.n} />
  </>;
  if (id === 'walk-until-rank') return <>
    <p>A depth-first walk for length {examples.rule.n} stops at leaf number {examples.rule.k}.</p>
    <LeafTree n={examples.rule.n} k={examples.rule.k} />
  </>;
  if (id === 'letter-by-letter') return <>
    <p>Length {examples.firstString.n}, rank {examples.firstString.k}: one block choice per position.</p>
    <BlockChoices n={examples.firstString.n} k={examples.firstString.k} />
    <Answer value={happyStrings(examples.firstString.n)[examples.firstString.k - 1]} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>Chosen: letter by letter, using block sizes. The work is one step per position.</p>
    <StrategyCompare n={examples.longest.n} k={examples.longest.k} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
