// Scenes for the guided story. Pictures come from the trace of the current input, or from the authored teaching inputs in learningSteps.js.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const OPENERS = '([{';
const CLOSER_TO_OPENER = { ')': '(', ']': '[', '}': '{' };

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const hotChip = { ...chip, fontWeight: 700, background: 'var(--primary)', color: 'var(--on-primary, #fff)' };

// The input drawn one character per box. `at` is highlighted; characters from..to are shaded.
function CharTape({ text, at = -1, from = -1, to = -1, label = 'Input characters' }) {
  const chars = [...text];
  if (!chars.length) return <em>empty string</em>;
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {chars.map((char, index) => {
      const hot = index === at;
      const shaded = index >= from && index <= to;
      return <span key={index} style={{
        ...chip, minWidth: 28, textAlign: 'center', fontWeight: hot ? 700 : 400,
        background: hot ? 'var(--primary)' : shaded ? 'var(--surface)' : 'var(--surface2)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{char}</span>;
    })}
  </div>;
}

// The stack drawn bottom to top, so the top chip is the one a closer is compared with.
function StackView({ stack, caption = 'Stack' }) {
  if (!stack?.length) return <small>{caption}: empty</small>;
  return <div aria-label={caption} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', alignItems: 'center' }}>
    <small>{caption} (bottom to top):</small>
    {stack.map((item, index) => <span key={index} style={index === stack.length - 1 ? hotChip : chip}>{item}</span>)}
  </div>;
}

// One row per character that the trace reads: its action and the stack after it.
// A mismatch stops the trace, so later characters are shown as never read.
function ReadTable({ text }) {
  const { frames } = buildTrace(text);
  const rows = frames.filter(frame => frame.phase === 'push' || frame.phase === 'pop' || (frame.phase === 'invalid' && frame.i < text.length));
  const last = frames.at(-1);
  const readCount = rows.length && rows.at(-1).phase === 'invalid' ? rows.at(-1).i + 1 : text.length;
  const actionName = { push: 'push opener', pop: 'pop matching opener', invalid: 'mismatch, stop' };
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <CharTape text={text} at={rows.length && rows.at(-1).phase === 'invalid' ? rows.at(-1).i : -1} />
    {rows.length > 0 && <table aria-label="Stack after each character" style={{ borderCollapse: 'collapse', fontSize: '0.9em' }}>
      <thead><tr><th>Position</th><th>Character</th><th>Action</th><th>Stack after</th></tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>
        <td>{row.i}</td><td style={{ fontFamily: 'monospace' }}>{row.char}</td><td>{actionName[row.phase]}</td>
        <td style={{ fontFamily: 'monospace' }}>{row.stack.length ? row.stack.join(' ') : 'empty'}</td>
      </tr>)}</tbody>
    </table>}
    {!rows.length && <small>No character is read into the stack.</small>}
    {text.length - readCount > 0 && <small>{text.length - readCount} later character(s) are never read, because the answer is already false.</small>}
    <StackView stack={last?.stack} caption="Stack when the trace stops" />
    <output aria-label="Answer for this input">{last?.phase === 'valid' ? 'true' : 'false'}</output>
  </div>;
}

// Each closer and the single opener it needs. Closers present in the input are bold.
function PairTable({ text }) {
  const present = new Set([...text]);
  return <table aria-label="Closer to opener lookup" style={{ borderCollapse: 'collapse' }}>
    <tbody>{Object.entries(CLOSER_TO_OPENER).map(([closer, opener]) => <tr key={closer} style={{ fontWeight: present.has(closer) ? 700 : 400 }}>
      <td style={{ fontFamily: 'monospace', padding: '2px 10px' }}>{closer}</td><td>needs</td><td style={{ fontFamily: 'monospace', padding: '2px 10px' }}>{opener}</td>
    </tr>)}</tbody>
  </table>;
}

// The alternative that deletes adjacent pairs: every round is shown as a row of characters.
function DeletionRounds({ text }) {
  const rounds = [text];
  let current = text;
  for (;;) {
    const next = current.replaceAll('()', '').replaceAll('[]', '').replaceAll('{}', '');
    if (next === current) break;
    rounds.push(next);
    current = next;
  }
  const shown = rounds.slice(0, 8);
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <ol aria-label="Pair deletion rounds" style={{ display: 'grid', gap: 6, listStylePosition: 'inside' }}>
      {shown.map((line, index) => <li key={index}><small>round {index}: </small><CharTape text={line} /></li>)}
    </ol>
    {rounds.length > shown.length && <small>{rounds.length - shown.length} more round(s) follow in the same way.</small>}
    <small>Valid only when the last round is empty.</small>
  </div>;
}

// The alternative that counts openers and closers. It ignores kinds and order, so it can disagree with the stack trace.
function CounterView({ text }) {
  const chars = [...text];
  const opened = chars.filter(char => OPENERS.includes(char)).length;
  const closed = chars.length - opened;
  const real = buildTrace(text).result;
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <CharTape text={text} />
    <p>Openers counted: <output>{opened}</output>. Closers counted: <output>{closed}</output>. The counter says: <output>{opened === closed ? 'balanced' : 'not balanced'}</output>.</p>
    <p>The stack trace says: <output>{real ? 'true' : 'false'}</output>. The counter cannot see that the kinds or the order are wrong.</p>
  </div>;
}

// The alternative that scans forward from each opener to the closer it nests with. Each row shows the scanned span.
function ForwardScans({ text }) {
  const chars = [...text];
  const scans = [];
  chars.forEach((char, start) => {
    if (!OPENERS.includes(char)) return;
    let depth = 0;
    for (let j = start + 1; j < chars.length; j++) {
      const c = chars[j];
      if (OPENERS.includes(c)) { depth++; continue; }
      if (depth === 0) { scans.push({ start, end: j, matched: CLOSER_TO_OPENER[c] === char }); return; }
      depth--;
    }
    scans.push({ start, end: -1, matched: false });
  });
  if (!scans.length) return <small>No opener in this input, so there is nothing to scan.</small>;
  const shown = scans.slice(0, 8);
  return <ol aria-label="Forward scans" style={{ display: 'grid', gap: 6 }}>
    {shown.map((scan, index) => <li key={index}>
      <CharTape text={text} at={scan.start} from={scan.start} to={scan.end >= 0 ? scan.end : scan.start} />
      <small>opener at {scan.start} {scan.end >= 0 ? `pairs with position ${scan.end}: ${scan.matched ? 'the kinds match' : 'the kinds differ'}` : 'never finds its closer'}</small>
    </li>)}
  </ol>;
}

// Trace beat for the implementation scenes: the input with the current position, the stack, and the comparison.
function StepState({ step, run }) {
  const { stack = [], popped = [], i, char, expected, compare } = step;
  const at = i !== undefined && i !== null && i >= 0 && i < run.input.length ? i : -1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <CharTape text={run.input} at={at} label="Input position" />
    {at >= 0 && <small>position {i} · '{char}'</small>}
    <StackView stack={stack} />
    {compare && <small>{compare.left.label}: {String(compare.left.value)} {compare.op} {compare.right.label}: {String(compare.right.value)}. {compare.verdict}</small>}
    {popped.length > 0 && <small>popped {popped.map(row => row.value).join(', ')}</small>}
    {expected && !compare && <small>this closer needs {expected} on top</small>}
  </div>;
}

// Authored input for each edge scene. Two scenes share an input and examine a different property of it.
const EDGE_INPUT = {
  'edge-empty': edgeExamples.empty,
  'edge-lone-closer': edgeExamples.loneCloser,
  'edge-lone-opener': edgeExamples.loneOpener,
  'edge-type-mismatch': edgeExamples.typeMismatch,
  'edge-crossed-pairs': edgeExamples.crossedPairs,
  'edge-nested-pairs': edgeExamples.nested,
  'edge-unclosed-tail': edgeExamples.loneOpener,
  'edge-stack-empty-at-end': edgeExamples.nested,
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a string of brackets using only ( ) [ ] { }. Output: true when the brackets are well formed, otherwise false.</p>
    <CharTape text={run.input} label="Current string" />
    <p>Result for the current string: <output>{run.result ? 'true' : 'false'}</output></p>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current string, the answer is:</p>
    <CharTape text={run.input} label="Current string" />
    <StackView stack={run.frames.at(-1)?.stack} caption="Stack when the trace ends" />
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'rule-closer-newest') return <>
    <p>A closer must match the most recent unmatched opener. A matching kind further down the stack does not count.</p>
    <ReadTable text={edgeExamples.crossedPairs} />
  </>;
  if (id === 'edge-empty') return <>
    <p>Example: the empty string. Nothing is opened, so nothing is left open.</p>
    <ReadTable text={EDGE_INPUT[id]} />
  </>;
  if (id === 'edge-lone-closer') return <>
    <p>Example: a closer arrives while the stack is empty.</p>
    <ReadTable text={EDGE_INPUT[id]} />
  </>;
  if (id === 'edge-lone-opener') return <>
    <p>Example: one opener and no closer.</p>
    <ReadTable text={EDGE_INPUT[id]} />
  </>;
  if (id === 'edge-type-mismatch') return <>
    <p>Example: the closer {'}'} arrives, but the top of the stack is (.</p>
    <ReadTable text={EDGE_INPUT[id]} />
  </>;
  if (id === 'edge-crossed-pairs') return <>
    <p>Example: the pairs overlap, so the ] closer finds ( on top, not [.</p>
    <ReadTable text={EDGE_INPUT[id]} />
  </>;
  if (id === 'edge-nested-pairs') return <>
    <p>Example: each pair sits inside the next, and the stack unwinds in reverse order.</p>
    <ReadTable text={EDGE_INPUT[id]} />
  </>;
  if (id === 'edge-unclosed-tail') return <>
    <p>Example: the single opener is read without a mismatch, yet it is still on the stack at the end.</p>
    <ReadTable text={EDGE_INPUT[id]} />
  </>;
  if (id === 'edge-stack-empty-at-end') return <>
    <p>Example: every opener is closed, so the stack is empty after the last character.</p>
    <ReadTable text={EDGE_INPUT[id]} />
  </>;
  if (id === 'intuition-lifo') return <>
    <p>Authored example: the openers stack up, and the newest one is the first to be popped.</p>
    <ReadTable text={edgeExamples.nested} />
  </>;
  if (id === 'intuition-closer-lookup') return <>
    <p>Each closer has one partner. The bold rows are the closers in the current input.</p>
    <PairTable text={run.input} />
    <CharTape text={run.input} label="Current string" />
  </>;
  if (id === 'intuition-fail-fast') return <>
    <p>Authored example: the {']'} closer fails at position 3, so the final {'}'} is never read.</p>
    <ReadTable text={edgeExamples.crossedPairs} />
  </>;
  if (id === 'alt-pair-removal') return <>
    <p>Each round deletes every adjacent pair, using the current string.</p>
    <DeletionRounds text={run.input} />
  </>;
  if (id === 'alt-single-counter') return <>
    <p>Authored example: three openers and three closers, yet the pairs overlap.</p>
    <CounterView text={edgeExamples.crossedPairs} />
  </>;
  if (id === 'alt-brute-force-scan') return <>
    <p>Each opener scans forward for its partner, using the current string.</p>
    <ForwardScans text={run.input} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>The stack trace for the current string: each character is read once.</p>
    <ReadTable text={run.input} />
  </>;
  if (id === 'walkthrough') return <>
    <p>The full trace for the current string, one row per operation.</p>
    <ReadTable text={run.input} />
  </>;
  if (beat?.step) return <StepState step={beat.step} run={run} />;
  return null;
}
