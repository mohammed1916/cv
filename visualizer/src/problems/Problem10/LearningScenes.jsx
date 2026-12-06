// Scenes for the guided story. Every picture is drawn from the run's input and trace frames, or from an authored edge example.
import { buildTrace } from './algorithm.js';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const card = { border: '1px solid var(--border)', borderRadius: 8, padding: 8, background: 'var(--surface)', display: 'grid', gap: 4, minWidth: 180 };
const tf = value => (value ? 'T' : 'F');

// Small DP grid; the current cell is outlined and the cells it reads are shaded.
function MiniGrid({ table, pattern, text, cell }) {
  return <div role="table" aria-label="DP table" style={{ display: 'inline-grid', gap: 2, overflow: 'auto', maxWidth: '100%' }}>
    {table.map((row, r) => <div key={`r${r}`} role="row" style={{ display: 'flex', gap: 2 }}>
      <span style={{ width: 24, textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{r === 0 ? 'ε' : text[r - 1]}</span>
      {row.map((value, c) => {
        const current = cell && cell.i === r && cell.j === c;
        return <span key={`c${c}`} role="cell" style={{ width: 24, height: 22, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: 12, border: current ? '2px solid var(--text)' : '1px solid var(--border)', background: value ? 'color-mix(in srgb, var(--primary) 25%, transparent)' : 'var(--surface2)', color: 'var(--text)' }}>{tf(value)}</span>;
      })}
    </div>)}
    <div role="row" style={{ display: 'flex', gap: 2, paddingLeft: 26 }}>
      {[...pattern].map((token, index) => <span key={`p${index}`} style={{ width: 24, textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{token}</span>)}
    </div>
  </div>;
}

// One row of characters; the indices in active are highlighted.
function TokenRow({ label, value, active = [], name }) {
  const tokens = [...value];
  return <div aria-label={name} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>
    <span style={{ color: 'var(--text-muted)', minWidth: 56 }}>{label}</span>
    {tokens.length === 0 && <small>empty</small>}
    {tokens.map((token, index) => {
      const on = active.includes(index);
      return <span key={index} style={{ minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontWeight: on ? 700 : 400, background: on ? 'var(--primary)' : 'var(--surface)', color: on ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{token}</span>;
    })}
  </div>;
}

// Splits the pattern into units: a token together with its star is one unit.
function starUnits(pattern) {
  const units = [];
  for (let k = 0; k < pattern.length; k++) {
    if (pattern[k + 1] === '*') {
      units.push({ token: pattern[k], starred: true });
      k++;
    } else {
      units.push({ token: pattern[k], starred: false });
    }
  }
  return units;
}

// The pattern as units; a starred unit has a heavier border so the binding is visible.
function PatternUnits({ pattern }) {
  return <div aria-label="Pattern units" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>
    <span style={{ color: 'var(--text-muted)', minWidth: 56 }}>pattern</span>
    {pattern.length === 0 && <small>empty</small>}
    {starUnits(pattern).map((unit, index) => <span key={index} style={{ fontFamily: 'monospace', padding: '4px 8px', borderRadius: 8, border: unit.starred ? '2px solid var(--primary)' : '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>
      {unit.token}{unit.starred ? '*' : ''}
    </span>)}
  </div>;
}

// The final table of a run, optionally with one cell outlined.
function FinalGrid({ run, cell = null, caption = null }) {
  const table = run.frames[run.frames.length - 1].table;
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <MiniGrid table={table} pattern={run.input.pattern} text={run.input.text} cell={cell} />
    {caption && <p>{caption}</p>}
  </div>;
}

// Top-down search without a table. It counts every call and every repeated state; capped so long patterns stay responsive.
function searchCalls(text, pattern, cap = 400) {
  const seen = new Map();
  const order = [];
  let calls = 0;
  const go = (i, j) => {
    if (calls >= cap) return false;
    calls++;
    const key = `${i},${j}`;
    seen.set(key, (seen.get(key) ?? 0) + 1);
    if (order.length < 10) order.push(key);
    if (j === pattern.length) return i === text.length;
    const first = i < text.length && (pattern[j] === '.' || pattern[j] === text[i]);
    if (pattern[j + 1] === '*') return go(i, j + 2) || (first && go(i + 1, j));
    return first && go(i + 1, j + 1);
  };
  go(0, 0);
  return { calls, distinct: seen.size, repeats: calls - seen.size, capped: calls >= cap, order };
}

function SearchCount({ text, pattern }) {
  const search = searchCalls(text, pattern);
  return <div aria-label="Recursive calls" style={{ display: 'grid', gap: 6 }}>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <span style={chip}>{`calls: ${search.calls}${search.capped ? ' (stopped at the cap)' : ''}`}</span>
      <span style={chip}>{`distinct states: ${search.distinct}`}</span>
      <span style={chip}>{`repeated states: ${search.repeats}`}</span>
    </div>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {search.order.map((key, index) => <span key={index} style={chip}>{`(${key})`}</span>)}
    </div>
    <small>The first chips are the first calls in the order the search makes them, as (text index, pattern index).</small>
  </div>;
}

// Each starred unit can take zero, one, two or more copies, so every star adds another set of choices.
function ExpandStars({ pattern }) {
  const stars = starUnits(pattern).filter(unit => unit.starred);
  if (!stars.length) return <p>This pattern has no star, so every token is matched exactly once.</p>;
  return <div style={{ display: 'grid', gap: 6 }}>
    <PatternUnits pattern={pattern} />
    {stars.map((unit, index) => <div key={index} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
      <span style={chip}>{`${unit.token}*`}</span>
      {['0 copies', '1 copy', '2 copies', 'and so on'].map(option => <span key={option} style={{ ...chip, color: 'var(--text-muted)' }}>{option}</span>)}
    </div>)}
    <p>{`${stars.length} starred token${stars.length === 1 ? '' : 's'} means every combination of copies has to be tried.`}</p>
  </div>;
}

// The last text character against the last pattern unit; a starred last unit is compared through its token.
function LastToken({ run }) {
  const { text, pattern } = run.input;
  const lastUnit = pattern.endsWith('*') ? pattern.length - 2 : pattern.length - 1;
  return <div style={{ display: 'grid', gap: 4 }}>
    <TokenRow label="text" value={text} active={text.length ? [text.length - 1] : []} name="Text" />
    <TokenRow label="pattern" value={pattern} active={lastUnit >= 0 ? [lastUnit] : []} name="Pattern" />
    <p>{text.length ? `Compare "${text[text.length - 1]}" with the last token of the pattern.` : 'The text is empty, so there is no last character to compare.'}</p>
  </div>;
}

// The first starred cell the run reaches: the two options side by side, with the values the frame already holds.
function StarChoice({ run }) {
  const frame = run.frames.find(item => item.phase === 'star_multi');
  if (!frame) return <p>This input never reaches a starred cell, so there is no choice to draw.</p>;
  const { i, j, table } = frame;
  const starred = run.input.pattern[j - 2];
  const char = run.input.text[i - 1];
  const matches = starred === '.' || starred === char;
  return <div aria-label="Star choice" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
    <div style={card}>
      <strong>Zero copies</strong>
      <span style={{ fontFamily: 'monospace' }}>{`dp[${i}][${j - 2}] = ${tf(table[i][j - 2])}`}</span>
    </div>
    <div style={card}>
      <strong>One more copy</strong>
      <span style={{ fontFamily: 'monospace' }}>{`"${char}" matches "${starred}": ${matches ? 'yes' : 'no'}`}</span>
      <span style={{ fontFamily: 'monospace' }}>{`dp[${i - 1}][${j}] = ${tf(table[i - 1][j])}`}</span>
    </div>
  </div>;
}

// Edge example: its text, its pattern units, its final table and the answer, all from the authored input.
function EdgeVisual({ example }) {
  const trace = buildTrace(example);
  const { text, pattern } = example;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ width: '100%' }}>
      <TokenRow label="text" value={text} active={text.length ? [...text].map((_, index) => index) : []} name="Edge text" />
      <PatternUnits pattern={pattern} />
    </div>
    <MiniGrid table={trace.frames[trace.frames.length - 1].table} pattern={pattern} text={text} cell={{ i: text.length, j: pattern.length }} />
    <output aria-label="Answer for this example">{trace.result ? 'Matches the whole text → true' : 'Does not match the whole text → false'}</output>
  </div>;
}

function TraceBeat({ beat, run }) {
  const { step } = beat;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ width: '100%' }}>
      <TokenRow label="text" value={run.input.text} active={step.i > 0 ? [step.i - 1] : []} name="Text" />
    </div>
    <MiniGrid table={step.table} pattern={run.input.pattern} text={run.input.text} cell={{ i: step.i, j: step.j }} />
  </div>;
}

// Visual for the non-trace scenes that need the current run; null means the scene is text only.
function teachingVisual(id, run) {
  const { text, pattern } = run.input;
  const m = text.length;
  const n = pattern.length;
  switch (id) {
    case 'rule-star-binds':
      return <PatternUnits pattern={pattern} />;
    case 'intuition-prefixes':
      return <FinalGrid run={run} cell={{ i: m, j: n }} caption="The last cell answers the question for the whole text and the whole pattern." />;
    case 'intuition-last-token':
      return <LastToken run={run} />;
    case 'intuition-star-choice':
      return <StarChoice run={run} />;
    case 'alt-recursion':
      return <SearchCount text={text} pattern={pattern} />;
    case 'alt-expand':
      return <ExpandStars pattern={pattern} />;
    case 'alt-table':
      return <FinalGrid run={run} />;
    case 'chosen-table':
      return <FinalGrid run={run} cell={{ i: m, j: n }} caption={`${(m + 1) * (n + 1)} cells, each filled once from cells that are already computed.`} />;
    default:
      return null;
  }
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'problem-input-output') return <>
    <p>Input: a text and a pattern. The pattern uses letters, "." for any single character, and "*" for zero or more copies of the token before it.</p>
    {run && <>
      <TokenRow label="text" value={run.input.text} name="Input text" />
      <PatternUnits pattern={run.input.pattern} />
    </>}
    <p>Output: true when the pattern matches the entire text, otherwise false.</p>
  </>;
  if (id === 'problem-expected-answer') {
    const all = run ? [...run.input.text].map((_, index) => index) : [];
    return <>
      <p>For the current input, the answer is:</p>
      {run && <>
        <TokenRow label="text" value={run.input.text} active={all} name="Whole text" />
        <PatternUnits pattern={run.input.pattern} />
      </>}
      <output aria-label="Expected answer">{run ? (run.result ? 'true' : 'false') : ''}</output>
    </>;
  }
  if (beat?.step) return <TraceBeat beat={beat} run={run} />;
  const exampleKey = {
    'edge-empty-text': 'emptyText', 'edge-zero-copies': 'zeroCopies', 'edge-many-copies': 'manyCopies',
    'edge-dot-any': 'dotAny', 'edge-dot-needs-one': 'dotNeedsOne', 'edge-whole-text': 'wholeText',
    'edge-star-single-token': 'zeroCopies', 'edge-star-only-pattern': 'emptyText',
  }[id];
  if (exampleKey) {
    return <>
      <p>{beat?.narration}</p>
      <EdgeVisual example={edgeExamples[exampleKey]} />
    </>;
  }
  const visual = run ? teachingVisual(id, run) : null;
  if (visual) return <>
    {beat && <p>{beat.narration}</p>}
    {visual}
  </>;
  if (beat) return <p>{beat.narration}</p>;
  return null;
}
