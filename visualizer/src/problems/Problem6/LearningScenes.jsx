// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
// Every picture is computed from the same run or authored example the walkthrough uses.
import { edgeExamples, getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm.js';

export { getLearningSteps } from './learningSteps';

const FOUR_ROWS = edgeExamples.find(item => item.id === 'four-rows');
const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const grid = { display: 'grid', gap: 8, justifyItems: 'center' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// One letter cell. The hot cell is the current character; placed cells are tinted so the filled part of the string is visible.
function cellStyle(hot, placed) {
  return {
    minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', borderRadius: 6,
    border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
    background: hot ? 'var(--primary)' : placed ? 'var(--surface2)' : 'var(--surface)',
    color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  };
}

// The string as cells. Optional tags sit under each letter (an index or a row), hot marks the current character index.
function LetterCells({ letters, hot = -1, filled = 0, tags = [], label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...letters].map((letter, index) => <span key={index} style={cellStyle(index === hot, index < filled)}>
      {letter}
      {tags[index] !== undefined && tags[index] !== null && <small style={{ display: 'block', fontSize: 10, opacity: 0.8 }}>{tags[index]}</small>}
    </span>)}
  </div>;
}

// The row each character lands in, taken from the trace placements. Null everywhere when the zigzag is skipped.
function rowTags(s, numRows) {
  const { placements } = buildTrace({ s, numRows });
  const tags = Array.from({ length: s.length }, () => null);
  for (const item of placements) tags[item.col] = `r${item.row}`;
  return tags;
}

// The zigzag as a grid: each character in the row and column the cursor visits, blank elsewhere.
function ZigzagGrid({ s, numRows }) {
  const { placements } = buildTrace({ s, numRows });
  if (!placements.length) return <em>One row or enough rows: the zigzag does not change the order.</em>;
  const cell = new Map(placements.map(item => [`${item.row}-${item.col}`, item.char]));
  return <div role="table" aria-label="Zigzag grid" style={{ display: 'grid', gap: 3, gridTemplateColumns: `repeat(${s.length}, 22px)` }}>
    {Array.from({ length: numRows }, (_, r) => Array.from({ length: s.length }, (_, c) => (
      <span key={`${r}-${c}`} style={{ textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)', background: cell.has(`${r}-${c}`) ? 'color-mix(in srgb, var(--primary) 22%, transparent)' : 'transparent' }}>
        {cell.get(`${r}-${c}`) ?? '·'}
      </span>
    )))}
  </div>;
}

// Each row's bucket, read from top to bottom, with the joined answer.
function RowReading({ s, numRows }) {
  const { frames, result } = buildTrace({ s, numRows });
  const last = frames[frames.length - 1];
  const buckets = last.rows ?? [];
  return <div style={grid}>
    <div style={row}>
      {buckets.map((value, index) => <span key={index} style={chip}>row {index}: {value || '—'}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Reading: ${result}`}</output>
  </div>;
}

// Shows the letters with their rows, the zigzag grid, and the row buckets for one authored example.
function ExampleInput({ example }) {
  return <div style={grid}>
    <small>s = {example.s}, numRows = {example.numRows}</small>
    <LetterCells letters={example.s} tags={rowTags(example.s, example.numRows)} label="Example letters with rows" />
    <ZigzagGrid s={example.s} numRows={example.numRows} />
    <RowReading s={example.s} numRows={example.numRows} />
  </div>;
}

// The period formula for the four-row example: each row takes the indexes whose position mod the period matches it.
function PeriodRows({ s, numRows }) {
  const period = 2 * (numRows - 1);
  const indexes = Array.from({ length: s.length }, (_, i) => i);
  const buckets = Array.from({ length: numRows }, (_, r) => ({
    r,
    at: indexes.filter(i => i % period === r || i % period === period - r),
  }));
  return <div style={grid}>
    <small>period = 2 × (numRows − 1) = {period}</small>
    <LetterCells letters={s} tags={indexes} label="Input letters with indexes" />
    <div style={row}>
      {buckets.map(({ r, at }) => <span key={r} style={chip}>row {r}: {at.map(i => s[i]).join('') || '—'} from indexes {at.join(', ') || '—'}</span>)}
    </div>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
// The input letters show which index is current and which are already placed; the matching row chip is highlighted.
function StepState({ step, s }) {
  const { rows = [], char, charIndex, row: current, nextRow, output } = step;
  const hasIndex = charIndex !== null && charIndex !== undefined;
  return <div style={grid}>
    <p><strong>{step.message}</strong></p>
    {s ? <LetterCells letters={s} hot={hasIndex ? charIndex : -1} filled={step.placed ?? 0} tags={Array.from(s, (_, i) => i)} label="Input letters" /> : null}
    {char !== null && char !== undefined && <small>char {char} at index {charIndex} · row {current}{nextRow !== null && nextRow !== undefined ? ` → ${nextRow}` : ''}</small>}
    <div style={row} aria-label="Row buckets">
      {rows.map((value, index) => <span key={index} style={index === current ? { ...chip, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 } : chip}>row {index}: {value || '—'}</span>)}
    </div>
    {output ? <output aria-label="Output so far">{`Output so far: ${output}`}</output> : null}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a string s and a number numRows. The output is the zigzag reading of s.</p>
    {run && <div style={grid}>
      <LetterCells letters={run.input.s} tags={Array.from(run.input.s, (_, i) => i)} label="Input string" />
      <small>Current input: s = {run.input.s}, numRows = {run.input.numRows}</small>
    </div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <div style={grid}>
      <LetterCells letters={run.input.s} label="Input letters" />
      <small>reordered by the zigzag into</small>
      <LetterCells letters={run.result} label="Answer letters" />
      <output aria-label="Expected answer">{run.result}</output>
    </div>}
  </>;
  if (id === 'zigzag-rule') return <>
    <p>Each character goes to the row where the zigzag is at that moment. The rows are then read top to bottom.</p>
    <ExampleInput example={FOUR_ROWS} />
  </>;
  if (id.startsWith('edge-') && id !== 'edge-empty') {
    return <>
      <p role="note">{beat?.narration ?? scene.title}</p>
      {beat?.example && <ExampleInput example={beat.example} />}
    </>;
  }
  if (id === 'edge-empty') return <div style={grid}>
    <p role="note">An empty string is rejected by the input check, so there is no zigzag to draw.</p>
    <div aria-label="Empty input" style={{ minWidth: 160, minHeight: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--border)', borderRadius: 6, fontFamily: 'monospace', color: 'var(--text)' }}>{'s = ""  (no cells)'}</div>
  </div>;
  if (id === 'intuition-zigzag-path' || id === 'intuition-turn-at-edges' || id === 'intuition-rows-then-join') return <>
    <p>{beat?.narration ?? scene.title}</p>
    <ExampleInput example={FOUR_ROWS} />
  </>;
  if (id === 'alt-grid') return <div style={grid}>
    <p>{beat?.narration ?? scene.title}</p>
    <ZigzagGrid s={FOUR_ROWS.s} numRows={FOUR_ROWS.numRows} />
  </div>;
  if (id === 'alt-period-formula') return <div style={grid}>
    <p>{beat?.narration ?? scene.title}</p>
    <PeriodRows s={FOUR_ROWS.s} numRows={FOUR_ROWS.numRows} />
  </div>;
  if (id === 'alt-row-buckets') return <div style={grid}>
    <p>{beat?.narration ?? scene.title}</p>
    <RowReading s={FOUR_ROWS.s} numRows={FOUR_ROWS.numRows} />
  </div>;
  if (id === 'chosen-strategy') return <div style={grid}>
    <p>{beat?.narration ?? scene.title}</p>
    <LetterCells letters={FOUR_ROWS.s} tags={rowTags(FOUR_ROWS.s, FOUR_ROWS.numRows)} label="Characters tagged with their row" />
    <RowReading s={FOUR_ROWS.s} numRows={FOUR_ROWS.numRows} />
  </div>;
  if (beat?.step) return <StepState step={beat.step} s={run?.input?.s} />;
  if (beat?.narration) return <p role="status">{beat.narration}</p>;
  return null;
}
