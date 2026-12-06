// Scenes for the guided story. Each non-text scene is drawn from the current run or from an authored input.
import { edgeExamples, edgeInputFor, getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm';
import GenerateParenthesesScene from './GenerateParenthesesScene';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const OPEN_STYLE = { background: '#dbeafe', color: '#1e40af', border: '1px solid #60a5fa' };
const CLOSE_STYLE = { background: '#fce7f3', color: '#9d174d', border: '1px solid #f472b6' };
const BAD = '#dc2626';

// Open minus close after each bracket. A negative level means a closer had no opener to match.
const balances = text => {
  let level = 0;
  return [...text].map(ch => { level += ch === '(' ? 1 : -1; return level; });
};
const firstBreak = text => balances(text).findIndex(level => level < 0);

// One bracket tile, with its running level underneath when asked for.
function Tile({ ch, flagged = false, level = null }) {
  return <span style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
    <span style={{ width: 26, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, borderRadius: 6, padding: '3px 0', ...(ch === '(' ? OPEN_STYLE : CLOSE_STYLE), outline: flagged ? `2px solid ${BAD}` : 'none' }}>{ch}</span>
    {level !== null && <small style={{ color: level < 0 ? BAD : 'var(--text-muted)' }}>{level}</small>}
  </span>;
}

// A bracket string drawn tile by tile. The flagged tile is the first bracket that breaks the rule.
function BracketString({ text, label, showLevels = true }) {
  const levels = balances(text);
  const bad = firstBreak(text);
  return <figure aria-label={`Bracket string ${text}`} style={{ margin: '6px 0', display: 'grid', justifyItems: 'center', gap: 4 }}>
    {label && <figcaption><small>{label}</small></figcaption>}
    {text === '' ? <span style={chip}>empty prefix</span>
      : <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
        {[...text].map((ch, index) => <Tile key={index} ch={ch} flagged={index === bad} level={showLevels ? levels[index] : null} />)}
      </div>}
    {showLevels && text !== '' && <small>numbers: open minus close so far</small>}
  </figure>;
}

// A whole answer on one line, with openers and closers in different colours.
function StringChip({ text }) {
  return <span style={{ display: 'inline-flex', gap: 1, padding: '2px 5px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)' }}>
    {[...text].map((ch, index) => <span key={index} style={{ fontFamily: 'monospace', fontWeight: 700, color: ch === '(' ? '#1e40af' : '#9d174d' }}>{ch}</span>)}
  </span>;
}

// The answers for one authored input. Long lists show only the count and the first few strings.
function Answers({ n }) {
  const { result } = buildTrace(n);
  const shown = result.length <= 14 ? result : result.slice(0, 6);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>n = {n} · {result.length} answers</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Answers for this example">
      {shown.map(text => <StringChip key={text} text={text} />)}
      {result.length > shown.length && <em>and {result.length - shown.length} more</em>}
    </div>
  </div>;
}

// n pairs drawn as n slots, one slot per pair.
function PairSlots({ n }) {
  return <div aria-label={`${n} pairs`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
    {Array.from({ length: n }, (_, index) => <span key={index} style={{ ...chip, fontWeight: 700 }}>()</span>)}
  </div>;
}

// Horizontal bars for a set of counts. The highlighted row is the one the sentence talks about.
function Bars({ rows, highlight }) {
  const max = Math.max(1, ...rows.map(row => row.value));
  return <div aria-label="Comparison" style={{ display: 'grid', gap: 4, width: '100%' }}>
    {rows.map(row => <div key={row.key} style={{ display: 'grid', gridTemplateColumns: 'minmax(110px, max-content) 1fr auto', gap: 8, alignItems: 'center' }}>
      <span style={{ fontFamily: 'monospace', fontWeight: row.key === highlight ? 700 : 400 }}>{row.label}</span>
      <span style={{ display: 'block', height: 10, borderRadius: 5, background: 'var(--surface)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <span style={{ display: 'block', height: '100%', width: `${(row.value / max) * 100}%`, background: row.key === highlight ? 'var(--primary)' : 'var(--border)' }} />
      </span>
      <small>{row.value}</small>
    </div>)}
  </div>;
}

// Catalan counts for n = 1 to upTo, with the current input highlighted.
function CatalanBars({ current, upTo }) {
  const rows = Array.from({ length: upTo }, (_, index) => index + 1)
    .map(n => ({ key: n, label: `n = ${n}`, value: buildTrace(n).result.length }));
  return <Bars rows={rows} highlight={current} />;
}

// A row of cells for a prefix length, filled up to the length reached.
function LengthTrack({ length, total, caption }) {
  return <figure aria-label={`length ${length} of ${total}`} style={{ margin: '4px 0', display: 'grid', gap: 3, width: '100%', maxWidth: 420 }}>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${total}, 1fr)`, gap: 2 }}>
      {Array.from({ length: total }, (_, index) => <span key={index} style={{ height: 14, borderRadius: 3, background: index < length ? 'var(--primary)' : 'var(--surface)', border: '1px solid var(--border)' }} />)}
    </div>
    <figcaption><small>{caption}</small></figcaption>
  </figure>;
}

// The parts of one balanced string: an opener, a balanced inside, a closer and a balanced rest.
function Parts({ parts }) {
  return <div aria-label="Parts of the string" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
    {parts.map(([text, label]) => <figure key={label} style={{ margin: 0, display: 'grid', justifyItems: 'center', gap: 3 }}>
      <span style={{ ...chip, minWidth: 44, textAlign: 'center' }}>{text === '' ? 'empty' : text}</span>
      <small>{label}</small>
    </figure>)}
  </div>;
}

// Frontier size per prefix length, counted from the distinct prefixes the run actually visits.
function frontierRows(run) {
  const byLength = new Map();
  for (const frame of run.frames) {
    if (frame.phase !== 'enter' && frame.phase !== 'record') continue;
    const length = frame.current.length;
    if (!byLength.has(length)) byLength.set(length, new Set());
    byLength.get(length).add(frame.current);
  }
  return [...byLength.entries()].sort((a, b) => a[0] - b[0])
    .map(([length, set]) => ({ key: length, label: `length ${length}`, value: set.size }));
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <GenerateParenthesesScene run={run} step={beat.step} />;
  if (id === 'input-output') return <>
    <p>The input is one number of pairs. The output is a list of strings.</p>
    <PairSlots n={run.input} />
    <output aria-label="Input and output">{`n = ${run.input} → ${run.result.length} strings`}</output>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current n, the expected answer is every balanced string of length 2n.</p>
    <Answers n={run.input} />
  </>;
  if (id === 'rule-balanced') return <>
    <p>Two strings of length 4 show the rule. "()()" keeps every prefix balanced, but ")(" breaks it at the first character.</p>
    <BracketString text="()()" label="valid: the level never drops below 0 and ends at 0" />
    <BracketString text=")(" label="invalid: the level drops below 0 at the first bracket" />
  </>;
  if (id === 'edge-smallest-choice') return <>
    <p>Example for this edge case:</p>
    <BracketString text="((" label="after one opener, an opener may follow" />
    <BracketString text="()" label="or a closer may follow" />
    <Answers n={edgeInputFor(id)} />
  </>;
  if (id === 'edge-no-leading-close') return <>
    <p>Example for this edge case:</p>
    <BracketString text=")" label="a closer as the first bracket has nothing to match, so it is never tried" />
    <Answers n={edgeInputFor(id)} />
  </>;
  if (id === 'edge-open-limit') return <>
    <p>Example for this edge case:</p>
    <BracketString text="((((" label="four openers for n = 4: open equals n, so no fifth opener is added" />
    <Answers n={edgeInputFor(id)} />
  </>;
  if (id === 'edge-close-never-leads') return <>
    <p>Example for this edge case:</p>
    <BracketString text="(()))" label="the fifth bracket would take the level to -1, so that closer is blocked" />
    <Answers n={edgeInputFor(id)} />
  </>;
  if (id === 'edge-full-length-stop') {
    const total = 2 * edgeInputFor(id);
    return <>
      <p>Example for this edge case, with n = {total / 2}:</p>
      <LengthTrack length={6} total={total} caption="a prefix of length 6 keeps growing" />
      <LengthTrack length={total} total={total} caption={`length ${total} is recorded and the branch stops`} />
    </>;
  }
  if (id === 'edge-catalan-count') return <>
    <p>Example for this edge case:</p>
    <CatalanBars current={edgeInputFor(id)} upTo={edgeInputFor(id)} />
  </>;
  if (id === 'edge-largest-n') return <>
    <p>Example for this edge case:</p>
    <CatalanBars current={edgeInputFor(id)} upTo={edgeInputFor(id)} />
  </>;
  if (id === 'edge-no-duplicates') {
    const { result } = buildTrace(edgeInputFor(id));
    return <>
      <p>Example for this edge case:</p>
      <Answers n={edgeInputFor(id)} />
      <output aria-label="Distinct check">{`${new Set(result).size} distinct of ${result.length} recorded`}</output>
    </>;
  }
  if (id === 'open-before-close') return <>
    <p><strong>Idea:</strong> the search keeps only what it needs, the open and close counts, and cuts a branch as soon as a rule fails.</p>
    <BracketString text="()" label="each closer here has an opener before it" />
    <BracketString text=")(" label="this closer has no opener before it" />
  </>;
  if (id === 'prefix-decides') return <>
    <p><strong>Idea:</strong> the search keeps only what it needs, the open and close counts, and cuts a branch as soon as a rule fails.</p>
    <BracketString text="(()" label="open 2, close 1: the next choice is an opener or a closer" />
    <BracketString text="()(" label="also open 2, close 1: the same next choices" />
  </>;
  if (id === 'prune-early') {
    const { frames } = buildTrace(edgeInputFor('edge-open-limit'));
    const rows = [
      { key: 'open', label: 'blocked (', value: frames.filter(frame => frame.phase === 'blocked_open').length },
      { key: 'close', label: 'blocked )', value: frames.filter(frame => frame.phase === 'blocked_close').length },
    ];
    return <>
      <p><strong>Idea:</strong> the search keeps only what it needs, the open and close counts, and cuts a branch as soon as a rule fails.</p>
      <Bars rows={rows} />
      <small>Cuts counted for n = {edgeInputFor('edge-open-limit')}.</small>
    </>;
  }
  if (id === 'generate-all-filter') {
    const rows = [
      { key: 'all', label: 'all strings', value: 4 ** run.input },
      { key: 'kept', label: 'balanced', value: run.result.length },
    ];
    return <>
      <p>This is an alternative to compare with the chosen search. Its answers match, but its work differs.</p>
      <Bars rows={rows} />
      <small>For n = {run.input}, 2 to the power 2n is {4 ** run.input} strings to test.</small>
    </>;
  }
  if (id === 'split-by-first-pair') return <>
    <p>This is an alternative to compare with the chosen search. Its answers match, but its work differs.</p>
    <Parts parts={[['(', 'opener'], ['()()', 'balanced inside'], [')', 'closer'], ['', 'balanced rest']]} />
  </>;
  if (id === 'level-by-level') return <>
    <p>This is an alternative to compare with the chosen search. Its answers match, but its work differs.</p>
    <Bars rows={frontierRows(run)} />
  </>;
  if (id === 'chosen-strategy') {
    const pruned = run.frames.filter(frame => frame.phase === 'blocked_open' || frame.phase === 'blocked_close').length;
    return <>
      <p>The chosen method is backtracking over prefixes, using the open and close counts.</p>
      <Bars rows={[
        { key: 'answers', label: 'answers', value: run.result.length },
        { key: 'cuts', label: 'cuts', value: pruned },
      ]} />
      <Answers n={edgeExamples.smallestChoice} />
    </>;
  }
  return null;
}
