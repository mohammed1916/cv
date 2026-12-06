// Scenes for the guided story. Each edge case has its own example; trace scenes draw the window from the current beat.
import { edgeExamples, answerFor, EDGE_EXAMPLE } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const active = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };
const MAX_TABLE = 30;

// The string as a row of characters with their indices. Characters in the window are highlighted.
function Strip({ text, from = null, to = null, bestFrom = null, bestTo = null }) {
  return <div aria-label="String" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...text].map((char, index) => {
      const inWindow = from !== null && index >= from && index <= to;
      const inBest = bestFrom !== null && index >= bestFrom && index <= bestTo;
      return <span key={index} style={{ display: 'grid', justifyItems: 'center', ...(inWindow || inBest ? active : chip), minWidth: 28 }}>
        <b>{char}</b><small>{index}</small>
      </span>;
    })}
  </div>;
}

// The best window recorded by the trace. The last frame holds the final answer.
function bestOf(run) {
  const frames = run?.frames ?? [];
  return frames.length ? frames[frames.length - 1].best : { start: 0, len: 1 };
}

function Answer({ text }) {
  return <output aria-label="Answer for this example">{`Longest palindrome: "${answerFor(text)}"`}</output>;
}

// Trace beat: the string with the current window and the best answer so far.
function TraceState({ step, text }) {
  const bestEnd = step.best.start + step.best.len - 1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Strip text={text} from={step.i} to={step.j} bestFrom={step.best.start} bestTo={bestEnd} />
    <small>{step.i !== null && step.i !== undefined ? `window s[${step.i}..${step.j}] · best so far length ${step.best.len}` : `best so far length ${step.best.len}`}</small>
  </div>;
}

// Grow by length: every window of length 1, 2 and 3, marked yes when it reads the same both ways.
function LengthLadder({ text }) {
  const n = text.length;
  const lengths = [1, 2, 3].filter(len => len <= n);
  return <div aria-label="Windows by length" style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {lengths.map(len => <div key={len} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', alignItems: 'center' }}>
      <small>{`length ${len}:`}</small>
      {Array.from({ length: n - len + 1 }, (_, i) => {
        const sub = text.slice(i, i + len);
        const palin = sub === [...sub].reverse().join('');
        return <span key={i} style={palin ? active : chip}>{`${sub} ${palin ? 'yes' : 'no'}`}</span>;
      })}
    </div>)}
  </div>;
}

// Brute force order: each substring is checked by reading it both ways.
function SubstringSweep({ text }) {
  const n = text.length;
  const total = (n * (n + 1)) / 2;
  const shown = [];
  for (let i = 0; i < n && shown.length < 6; i++) {
    for (let j = i; j < n && shown.length < 6; j++) shown.push([i, j]);
  }
  return <div aria-label="Substrings checked one by one" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <small>{`The input has ${total} substrings. The first ${shown.length} checked, in order:`}</small>
    {shown.map(([i, j]) => {
      const sub = text.slice(i, j + 1);
      const palin = sub === [...sub].reverse().join('');
      return <span key={`${i}-${j}`} style={palin ? active : chip}>{`s[${i}..${j}] = "${sub}" ${palin ? 'reads the same' : 'does not'}`}</span>;
    })}
  </div>;
}

// Expand from centre: the best palindrome's centre, with each outward step highlighted.
function CentreExpand({ text, run }) {
  const best = bestOf(run);
  const n = text.length;
  const lo0 = best.start + Math.floor((best.len - 1) / 2);
  const hi0 = best.start + Math.ceil((best.len - 1) / 2);
  const steps = [];
  let lo = lo0;
  let hi = hi0;
  while (lo >= 0 && hi < n && text[lo] === text[hi] && steps.length < 5) {
    steps.push([lo, hi]);
    lo--;
    hi++;
  }
  return <div aria-label="Expansion from the centre" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <small>{`Centre at index ${(lo0 + hi0) / 2}. Each step widens the window while the ends match.`}</small>
    {steps.map(([a, b]) => <Strip key={`${a}-${b}`} text={text} from={a} to={b} />)}
  </div>;
}

// Table of windows: row = start, column = end. Filled cells are palindromes found by the trace.
function WindowTable({ text, run }) {
  const n = text.length;
  if (n > MAX_TABLE) return <p>The table is drawn only up to {MAX_TABLE} characters. The walkthrough still shows each cell.</p>;
  const palin = new Set();
  for (const frame of run?.frames ?? []) {
    if ((frame.phase === 'init' || frame.phase === 'mark') && frame.isPalin && frame.i !== null) palin.add(`${frame.i},${frame.j}`);
  }
  const best = bestOf(run);
  const bestEnd = best.start + best.len - 1;
  return <div aria-label="Table of windows" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'grid', gridTemplateColumns: `auto repeat(${n}, 24px)`, gap: 3, alignItems: 'center', fontFamily: 'monospace', fontSize: 12 }}>
      <span />
      {Array.from({ length: n }, (_, j) => <small key={`h${j}`} style={{ textAlign: 'center' }}>{text[j]}</small>)}
      {Array.from({ length: n }, (_, i) => <TableRow key={`r${i}`} i={i} text={text} palin={palin} best={best} bestEnd={bestEnd} />)}
    </div>
    <small>{`Rows are start positions, columns are end positions. ${palin.size} windows are palindromes; the best is s[${best.start}..${bestEnd}].`}</small>
  </div>;
}

function TableRow({ i, text, palin, best, bestEnd }) {
  const n = text.length;
  return <>
    <small style={{ textAlign: 'right' }}>{i}</small>
    {Array.from({ length: n }, (_, j) => {
      if (j < i) return <span key={j} />;
      const on = palin.has(`${i},${j}`);
      const isBest = on && i === best.start && j === bestEnd;
      return <span key={j} style={{
        height: 22, borderRadius: 4, border: isBest ? '2px solid var(--text)' : '1px solid var(--border)',
        background: on ? 'var(--primary)' : 'var(--surface)',
      }} />;
    })}
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const current = run?.input ?? '';
  const best = bestOf(run);
  const bestEnd = best.start + best.len - 1;

  if (id === 'input-output') return <>
    <p>Input: one string of letters and digits. Output: the longest palindromic substring of that string.</p>
    <Strip text={current} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is the highlighted window:</p>
    <Strip text={current} bestFrom={best.start} bestTo={bestEnd} />
    <output aria-label="Expected answer">{`"${run?.result ?? ''}"`}</output>
  </>;
  if (id === 'palindrome-rule') return <>
    <p>A palindrome reads the same both ways. Letters of the answer must be next to each other in the input.</p>
    <Strip text="racecar" from={0} to={6} />
  </>;
  if (EDGE_EXAMPLE[id]) {
    const text = edgeExamples[EDGE_EXAMPLE[id]];
    const edgeBest = bestOf(buildTrace(text));
    return <>
      <p>Example: <code>{text}</code></p>
      <Strip text={text} bestFrom={edgeBest.start} bestTo={edgeBest.start + edgeBest.len - 1} />
      <Answer text={text} />
    </>;
  }
  if (beat?.step) return <TraceState step={beat.step} text={current} />;
  if (id === 'walkthrough-trace') return <>
    <p>The final beat of the trace returns this window:</p>
    <Strip text={current} bestFrom={best.start} bestTo={bestEnd} />
  </>;
  if (id === 'intuition-ends-and-inside') return <>
    <p>Check the two ends first, then the inside.</p>
    <Strip text="xyyx" from={0} to={3} />
  </>;
  if (id === 'intuition-grow-by-length') return <>
    <p>Windows of length one are always palindromes. Longer windows are decided by their ends and a shorter inner window:</p>
    <LengthLadder text={current.slice(0, 12)} />
  </>;
  if (id === 'intuition-remember-windows' || id === 'alt-table-of-windows' || id === 'selection-table') return <>
    <p>Each window is decided once and stored in its table cell:</p>
    <WindowTable text={current} run={run} />
  </>;
  if (id === 'alt-try-every-substring') return <>
    <p>Each substring is read both ways, one at a time:</p>
    <SubstringSweep text={current} />
  </>;
  if (id === 'alt-expand-from-centre') return <>
    <p>Starting at the centre of the answer, the window widens while the ends match:</p>
    <CentreExpand text={current} run={run} />
  </>;
  return <p>{scene.title}</p>;
}
