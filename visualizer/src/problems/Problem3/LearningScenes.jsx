// Scenes for the guided story. Each picture is drawn from a trace run: the walkthrough run, or an authored example traced with buildTrace.
import { edgeExamples } from './learningSteps';
import { buildTrace, parseInput } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const show = ch => (ch === ' ' ? '␠' : ch);
const pretty = text => text.replace(/ /g, '␠');

// Run for an authored example, in the same shape as the walkthrough run.
const runOf = text => ({ input: text, ...buildTrace(parseInput(text)) });
const framesOf = (run, phase) => (run?.frames ?? []).filter(frame => frame.phase === phase);

// The last window that set a new best length, read from the trace's update_max frames.
function bestWindowOf(run) {
  const frames = framesOf(run, 'update_max');
  const last = frames[frames.length - 1];
  if (!last) return null;
  return { from: last.snapshot.left, to: last.snapshot.right, length: last.snapshot.windowLen };
}

// Labels under cells from the trace: where left jumped, and where a new best length was set.
function traceMarks(run) {
  const marks = {};
  for (const frame of run.frames ?? []) {
    if (frame.phase === 'move_left') marks[frame.snapshot.right] = `left ${frame.snapshot.left}`;
    if (frame.phase === 'update_max') marks[frame.snapshot.right] = `best ${frame.snapshot.windowLen}`;
  }
  return marks;
}

// The characters with their indices. Cells inside [from, to] are highlighted; marks put a label under a cell.
function Cells({ text, from = null, to = null, marks = {}, label = 'Characters' }) {
  const chars = [...(text ?? '')];
  if (chars.length === 0) return <em>empty string</em>;
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {chars.map((ch, i) => {
      const inside = from !== null && i >= from && i <= to;
      return <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <small>{i}</small>
        <span style={{ ...chip, background: inside ? 'var(--primary)' : chip.background, color: inside ? 'var(--on-primary, #fff)' : chip.color, fontWeight: marks[i] ? 700 : 400 }}>{show(ch)}</span>
        <small style={{ minHeight: 14 }}>{marks[i] ?? ''}</small>
      </div>;
    })}
  </div>;
}

// The answer for a run, with the window that achieves it.
function Answer({ run }) {
  const win = bestWindowOf(run);
  const picked = win ? pretty((run.input ?? '').slice(win.from, win.to + 1)) : '';
  return <output aria-label="Answer for this example">{win ? `Longest window: "${picked}" → length ${run.result}` : `length ${run.result}`}</output>;
}

// An authored example: its cells, the best window highlighted, and the answer.
function EdgeFigure({ text }) {
  const run = runOf(text);
  const win = bestWindowOf(run);
  return <>
    <Cells text={text} from={win ? win.from : null} to={win ? win.to : null} marks={traceMarks(run)} />
    <Answer run={run} />
  </>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ run, step }) {
  const { left, right, maxLen, charMap = [], currChar, windowLen } = step.snapshot ?? {};
  const text = run.input ?? '';
  const hasWindow = right !== null && right !== undefined && left !== null && left !== undefined && left <= right;
  const tags = {};
  const tag = (index, label) => { tags[index] = [...(tags[index] ?? []), label]; };
  for (const [ch, idx] of charMap) tag(idx, `last ${show(ch)}`);
  if (right !== null && right !== undefined) { tag(right, 'right'); tag(left, 'left'); }
  const marks = Object.fromEntries(Object.entries(tags).map(([index, labels]) => [index, labels.join(' · ')]));
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Cells text={text} from={hasWindow ? left : null} to={hasWindow ? right : null} marks={marks} label="Window and last-seen positions" />
    <small>{`left ${left ?? '–'} · right ${right ?? '–'} · s[right] ${currChar ? `'${show(currChar)}'` : '–'} · max_len ${maxLen ?? 0}`}</small>
    {windowLen !== undefined && windowLen !== null && <output aria-label="Window length">{`Window length ${windowLen}`}</output>}
  </div>;
}

// Each read as its own row, with the window that is valid after it.
function WindowTrail({ run }) {
  return <div aria-label="Window after each read" style={{ display: 'grid', gap: 8 }}>
    {framesOf(run, 'update_map').map((frame, k) => <div key={k}>
      <small>{`after reading right = ${frame.snapshot.right}`}</small>
      <Cells text={run.input} from={frame.snapshot.left} to={frame.snapshot.right} />
    </div>)}
  </div>;
}

// The last-seen map at the end of the trace, drawn on the cells it points to.
function LastSeen({ run }) {
  const updates = framesOf(run, 'update_map');
  const map = updates.length ? updates[updates.length - 1].snapshot.charMap : [];
  const marks = Object.fromEntries(map.map(([ch, idx]) => [idx, `last ${show(ch)}`]));
  return <>
    <Cells text={run.input} marks={marks} label="Last seen positions on the string" />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {map.map(([ch, idx]) => <span key={ch} style={chip}>{`'${show(ch)}' → ${idx}`}</span>)}
    </div>
  </>;
}

// The left pointer after each read. It never decreases.
function PointerTable({ run }) {
  return <table aria-label="Left pointer over time">
    <thead><tr><th>right</th><th>left</th><th>window length</th></tr></thead>
    <tbody>{framesOf(run, 'update_map').map((frame, k) => <tr key={k}>
      <td>{frame.snapshot.right}</td><td>{frame.snapshot.left}</td><td>{frame.snapshot.right - frame.snapshot.left + 1}</td>
    </tr>)}</tbody>
  </table>;
}

// A horizontal bar with its number, so two methods can be compared by work done.
function Bar({ label, value, max }) {
  const percent = max > 0 ? Math.round((100 * value) / max) : 0;
  return <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 48px', gap: 8, alignItems: 'center' }}>
    <span>{label}</span>
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, height: 14, overflow: 'hidden' }}>
      <div style={{ width: `${percent}%`, height: '100%', background: 'var(--primary)' }} />
    </div>
    <output>{value}</output>
  </div>;
}

// Number of substring checks the brute force makes: every start and end pair until a repeat.
function bruteChecks(text) {
  let checks = 0;
  for (let i = 0; i < text.length; i++) {
    for (let j = i; j < text.length; j++) {
      checks++;
      const piece = text.slice(i, j + 1);
      if (new Set(piece).size !== piece.length) break;
    }
  }
  return checks;
}

// The set-based shrink, row by row: the set after each read and how many left removals have happened.
function shrinkRows(text) {
  const set = new Set();
  const rows = [];
  let left = 0;
  let removals = 0;
  for (let right = 0; right < text.length; right++) {
    const ch = text[right];
    while (set.has(ch)) { set.delete(text[left]); left++; removals++; }
    set.add(ch);
    rows.push({ right, ch, set: [...set], removals });
  }
  return rows;
}

// Work of the three methods on one example, counted from the same run.
function MethodComparison({ text }) {
  const run = runOf(text);
  const reads = framesOf(run, 'check_right').length;
  const jumps = framesOf(run, 'move_left').length;
  const rows = shrinkRows(text);
  const removals = rows.length ? rows[rows.length - 1].removals : 0;
  return <table aria-label="Work per method">
    <thead><tr><th>Method</th><th>Work counted</th><th>Count</th></tr></thead>
    <tbody>
      <tr><td>Check every substring</td><td>substring checks</td><td>{bruteChecks(text)}</td></tr>
      <tr><td>Shrink with a set</td><td>reads plus removals</td><td>{`${reads + removals}`}</td></tr>
      <tr><td>Jump with last-seen positions</td><td>reads plus jumps</td><td>{`${reads + jumps}`}</td></tr>
    </tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState run={run} step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a string. Output: one integer, the longest run of distinct characters.</p>
    <Cells text={run.input} />
    <output aria-label="Output shape">{`${(run.input ?? '').length} characters in, one integer out: ${run.result}`}</output>
  </>;
  if (id === 'expected-answer') {
    const win = bestWindowOf(run);
    return <>
      <p>For the current input, the answer is the length of the highlighted window.</p>
      <Cells text={run.input} from={win ? win.from : null} to={win ? win.to : null} />
      <output aria-label="Expected answer">{`${run.result}`}</output>
    </>;
  }
  if (id === 'rule-no-repeat') {
    const text = 'a b!';
    const distinct = new Set(text).size;
    return <>
      <p>In this example, the highlighted window has four characters and checks whether any repeats.</p>
      <Cells text={text} from={0} to={text.length - 1} />
      <output aria-label="Window check">{distinct === text.length ? `Distinct: ${distinct} of ${text.length}, so the window is valid.` : `Distinct: ${distinct} of ${text.length}, a character repeats, so the window is not valid.`}</output>
    </>;
  }
  if (id === 'edge-single-char') return <>
    <p>Example: a single character.</p>
    <EdgeFigure text={edgeExamples.single} />
  </>;
  if (id === 'edge-repeated-adjacent') return <>
    <p>Example: the same character four times in a row. Each copy moves left forward.</p>
    <EdgeFigure text={edgeExamples.repeatedSame} />
  </>;
  if (id === 'edge-empty') return <>
    <p>Example: the empty string.</p>
    <Cells text={edgeExamples.empty} />
    <output aria-label="Answer for this example">{`length ${runOf(edgeExamples.empty).result}`}</output>
  </>;
  if (id === 'edge-outside-window') {
    const text = edgeExamples.outsideWindow;
    const run = runOf(text);
    const check = run.frames.find(frame => frame.compare?.op === '<');
    if (!check) return null;
    const earlier = check.compare.left.value;
    const from = check.snapshot.left;
    return <>
      <p>Example: the second a is not a repeat, because its earlier copy sits before the window.</p>
      <Cells text={text} from={from} to={check.snapshot.right} marks={{ [earlier]: `earlier a at ${earlier}`, [check.snapshot.right]: 'a now' }} />
      <p>{`The window starts at ${from}. ${check.compare.verdict}`}</p>
      <Answer run={run} />
    </>;
  }
  if (id === 'edge-case-and-spaces') return <>
    <p>Example: a and A are different, and the space counts as a character.</p>
    <EdgeFigure text={edgeExamples.caseAndSpaces} />
  </>;
  if (id === 'edge-all-distinct') return <>
    <p>Example: no character repeats, so the whole string is the window.</p>
    <EdgeFigure text={edgeExamples.caseAndSpaces} />
  </>;
  if (id === 'edge-digits-reset') return <>
    <p>Example: the second 1 repeats the first, so the window restarts after it.</p>
    <EdgeFigure text={edgeExamples.digits} />
  </>;
  if (id === 'edge-longest-last') {
    const run = runOf(edgeExamples.digits);
    const lengths = framesOf(run, 'update_max').map(frame => frame.snapshot.windowLen).join(', ');
    return <>
      <p>Example: the best length is set again on the last character, so the final read counts.</p>
      <EdgeFigure text={edgeExamples.digits} />
      <output aria-label="Best length after each new best">{`best lengths in order: ${lengths}`}</output>
    </>;
  }
  if (id === 'intuition-window-grows') return <>
    <p>The window on the example string after each read:</p>
    <WindowTrail run={runOf(edgeExamples.outsideWindow)} />
  </>;
  if (id === 'intuition-last-seen') return <>
    <p>The last-seen index of each character on the example string:</p>
    <LastSeen run={runOf(edgeExamples.outsideWindow)} />
  </>;
  if (id === 'intuition-left-forward') return <>
    <p>The left pointer on the example string. It only goes up.</p>
    <PointerTable run={runOf(edgeExamples.outsideWindow)} />
  </>;
  if (id === 'alt-brute-force') {
    const text = edgeExamples.digits;
    const reads = framesOf(runOf(text), 'check_right').length;
    return <>
      <p>Work on the example string, counted per method.</p>
      <Bar label="Brute force: substring checks" value={bruteChecks(text)} max={bruteChecks(text)} />
      <Bar label="Sliding window: reads" value={reads} max={bruteChecks(text)} />
    </>;
  }
  if (id === 'alt-shrink-set') return <>
    <p>The set of characters inside the window, after each read of the example string:</p>
    <table aria-label="Set after each read">
      <thead><tr><th>right</th><th>char</th><th>set</th><th>removals so far</th></tr></thead>
      <tbody>{shrinkRows(edgeExamples.digits).map(row => <tr key={row.right}>
        <td>{row.right}</td><td>{show(row.ch)}</td><td>{row.set.join(', ')}</td><td>{row.removals}</td>
      </tr>)}</tbody>
    </table>
  </>;
  if (id === 'alt-last-seen-jump') {
    const run = runOf(edgeExamples.digits);
    const reads = framesOf(run, 'check_right').length;
    const jumps = framesOf(run, 'move_left').length;
    return <>
      <p>The jump method reads each character once and jumps only when a repeat is inside the window.</p>
      <Bar label="Reads, one per character" value={reads} max={reads} />
      <Bar label="Jumps of left" value={jumps} max={reads} />
    </>;
  }
  if (id === 'select-last-seen-jump') return <>
    <p>Work on the example string, counted per method. The jump method is the chosen one.</p>
    <MethodComparison text={edgeExamples.digits} />
    <Answer run={runOf(edgeExamples.digits)} />
  </>;
  return null;
}
