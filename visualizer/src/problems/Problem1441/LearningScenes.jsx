// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses, or from an authored edge example.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const KIND_LABEL = { keep: 'kept', skip: 'push, pop', unread: 'not read' };

// Style for one stream cell. Kept values are filled, skipped values are outlined, unread values are dimmed.
function cellStyle(kind, current = false) {
  const keep = kind === 'keep';
  return {
    ...chip,
    minWidth: 30,
    textAlign: 'center',
    fontWeight: keep ? 700 : 400,
    background: keep ? 'var(--primary)' : 'var(--surface2)',
    color: keep ? 'var(--on-primary, #fff)' : 'var(--text)',
    outline: current ? '2px solid var(--text)' : kind === 'skip' ? '2px solid #0891b2' : 'none',
    opacity: kind === 'unread' ? 0.45 : 1,
  };
}

// The stream 1..n, with the target values in bold. Used to show the input itself.
function StreamRow({ n, target }) {
  return <div aria-label="Stream" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {Array.from({ length: n }, (_, i) => i + 1).map(v => <span key={v} style={cellStyle(target.includes(v) ? 'keep' : 'unread')}>{v}</span>)}
  </div>;
}

// The stream with what the solver does to each value: kept, pushed and popped, or not read yet.
function DecisionRow({ n, decisions, current = null }) {
  return <div aria-label="Stream decisions" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
    {Array.from({ length: n }, (_, i) => i + 1).map(v => {
      const kind = decisions.get(v) ?? 'unread';
      return <figure key={v} style={{ margin: 0, textAlign: 'center' }}>
        <span style={cellStyle(kind, v === current)}>{v}</span>
        <figcaption style={{ fontSize: 11 }}>{KIND_LABEL[kind]}</figcaption>
      </figure>;
    })}
  </div>;
}

// Each stream value the trace decided on: a kept target value or a skipped one.
function decisionsFor(run) {
  const decisions = new Map();
  for (const frame of run.frames) {
    if (frame.value === undefined) continue;
    decisions.set(frame.value, frame.phase === 'take' ? 'keep' : 'skip');
  }
  return decisions;
}

// Replays the operations against the stream 1..n, so each row shows the value moved and the stack after it.
function replayOps(ops) {
  const stack = [];
  const rows = [];
  let next = 1;
  for (const op of ops) {
    if (op === 'Push') {
      stack.push(next);
      rows.push({ op, value: next, stack: [...stack] });
      next += 1;
    } else {
      const value = stack.pop();
      rows.push({ op, value, stack: [...stack] });
    }
  }
  return rows;
}

// The stack drawn bottom to top, so the top value is the one on the right.
function StackChips({ stack }) {
  if (!stack?.length) return <small>stack is empty</small>;
  return <div aria-label="Stack" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Stack (top on right):</span>
    {stack.map((v, index) => <span key={index} style={chip}>{v}</span>)}
  </div>;
}

// The operation list as chips, with Push and Pop in different tints.
function OpsStrip({ ops, highlight = -1 }) {
  if (!ops.length) return <output aria-label="Operations">no operations</output>;
  return <ol aria-label="Operations" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', listStyle: 'none', padding: 0 }}>
    {ops.map((op, i) => <li key={i} style={{
      ...chip, fontWeight: i === highlight ? 700 : 400,
      background: op === 'Push' ? 'rgba(8,145,178,0.18)' : 'var(--surface2)',
    }}>{op}</li>)}
  </ol>;
}

// Edge-case scene body: the fixed example, its decisions for each stream value, the final stack and the operations.
function EdgeExample({ example }) {
  const trace = buildTrace(example);
  const rows = replayOps(trace.result);
  const finalStack = rows.length ? rows[rows.length - 1].stack : [];
  return <>
    <p>Target [{example.target.join(', ')}], n = {example.n}</p>
    <DecisionRow n={example.n} decisions={decisionsFor(trace)} />
    <StackChips stack={finalStack} />
    <OpsStrip ops={trace.result} />
  </>;
}

// Trace beat for the implementation scenes: the stream decisions so far, the kept stack and the operations.
function StepState({ step }) {
  const { stack = [], ops = [], next, skipped = null, index = null, n = 0 } = step.snapshot ?? {};
  const decisions = new Map();
  for (let v = 1; v <= n; v++) {
    if (v === skipped) decisions.set(v, 'skip');
    else if (v < next) decisions.set(v, stack.includes(v) ? 'keep' : 'skip');
  }
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <DecisionRow n={n} decisions={decisions} current={skipped ?? (next <= n ? next : null)} />
    <StackChips stack={stack} />
    <OpsStrip ops={ops} />
    {index !== null && <p>Target index {index}</p>}
  </div>;
}

// For each target value, the pointer's position in the stream and the values up to the target value.
function PointerWalk({ run }) {
  const decisions = decisionsFor(run);
  const rows = run.frames.filter(f => f.phase === 'advance' && f.snapshot.index !== null);
  return <ol aria-label="Pointer walk" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
    {rows.map((f, i) => {
      const value = f.snapshot.target[f.snapshot.index];
      const pointer = f.snapshot.next;
      return <li key={i} style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
        <span>Target {value}: pointer at {pointer}</span>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
          {Array.from({ length: value }, (_, k) => k + 1).map(x => {
            const kind = x === value ? 'keep' : (decisions.get(x) ?? 'unread');
            return <span key={x} style={cellStyle(kind, x === pointer)}>{x}</span>;
          })}
        </div>
      </li>;
    })}
  </ol>;
}

// Trace table: each operation, the value it moved, and the stack after it.
function OpTable({ ops }) {
  const rows = replayOps(ops);
  const shown = rows.slice(0, 12);
  return <div>
    <table aria-label="Stack after each operation" style={{ margin: '0 auto', borderCollapse: 'collapse' }}>
      <thead><tr><th>#</th><th>Operation</th><th>Value</th><th>Stack after</th></tr></thead>
      <tbody>{shown.map((row, i) => <tr key={i}>
        <td>{i + 1}</td><td>{row.op}</td><td>{row.value}</td><td><StackChips stack={row.stack} /></td>
      </tr>)}</tbody>
    </table>
    {rows.length > shown.length && <p>{rows.length - shown.length} more operations follow.</p>}
  </div>;
}

// Brute force: candidate operation strings double in length with each stream value, so the count grows as 4 to the power of n.
function CandidateCounts({ n }) {
  const shown = Math.min(n, 6);
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <ul aria-label="Candidate counts" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4 }}>
      {Array.from({ length: shown }, (_, i) => i + 1).map(k => <li key={k} style={{ fontFamily: 'monospace' }}>
        {`${k} stream value${k > 1 ? 's' : ''}: 4^${k} = ${4 ** k} candidate strings`}
      </li>)}
    </ul>
    <p>{n > 10 ? `This input has n = ${n}, so the candidate count is far beyond a million.` : `This input has n = ${n}, so there are 4^${n} = ${4 ** n} candidates.`}</p>
  </div>;
}

// Set membership: the target set, then each stream value checked against it.
function SetCheck({ run }) {
  const { target, n } = run.input;
  const decisions = new Map(Array.from({ length: n }, (_, i) => [i + 1, target.includes(i + 1) ? 'keep' : 'skip']));
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Target set" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
      <span>Set:</span>{target.map(v => <span key={v} style={chip}>{v}</span>)}
    </div>
    <DecisionRow n={n} decisions={decisions} />
  </div>;
}

// The three approaches compared side by side. The pointer walk is the one the solver uses.
const APPROACHES = [
  { name: 'Try every sequence', extra: 'none', time: 'exponential', chosen: false },
  { name: 'Set of wanted values', extra: 'a set of target values', time: 'O(n)', chosen: false },
  { name: 'Pointer walk', extra: 'an index into the target', time: 'O(n)', chosen: true },
];

function ApproachTable() {
  return <table aria-label="Approach comparison" style={{ margin: '0 auto', borderCollapse: 'collapse' }}>
    <thead><tr><th>Approach</th><th>Extra state</th><th>Time</th><th>Chosen</th></tr></thead>
    <tbody>{APPROACHES.map(a => <tr key={a.name} style={{ fontWeight: a.chosen ? 700 : 400 }}>
      <td>{a.name}</td><td>{a.extra}</td><td>{a.time}</td><td>{a.chosen ? 'yes' : 'no'}</td>
    </tr>)}</tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (EDGE_SCENES[id]) return <EdgeExample example={edgeExamples[EDGE_SCENES[id]]} />;
  if (id === 'choice') return <ApproachTable />;
  if (!run) return null;

  if (id === 'input-output') return <>
    <StreamRow n={run.input.n} target={run.input.target} />
    <OpsStrip ops={run.result} />
  </>;
  if (id === 'expected-answer') return <>
    <p>Target as a stack, bottom to top:</p>
    <StackChips stack={run.input.target} />
    <OpsStrip ops={run.result} />
  </>;
  if (id === 'stream-rule') return <DecisionRow n={run.input.n} decisions={decisionsFor(run)} />;
  if (id === 'intuition-in-order') return <>
    <DecisionRow n={run.input.n} decisions={decisionsFor(run)} />
    <p>The stream moves only to the right, so each value is decided when it is read.</p>
  </>;
  if (id === 'intuition-keep-or-undo') return <OpTable ops={run.result} />;
  if (id === 'intuition-pointer' || id === 'alt-pointer-walk') return <PointerWalk run={run} />;
  if (id === 'alt-brute-force') return <CandidateCounts n={run.input.n} />;
  if (id === 'alt-set-membership') return <SetCheck run={run} />;
  if (id.startsWith('impl-')) {
    if (beat?.step) return <StepState step={beat.step} />;
    return <p role="status">No value in this input reaches this step, so nothing is written here.</p>;
  }
  return null;
}
