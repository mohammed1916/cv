// Scenes for the guided story. Pictures come from the trace that drives the walkthrough, or from authored inputs run through buildTrace.
import { edgeExamples } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const EDGE_SCENES = {
  'edge-single-item': ['singleItem', 'Example: the list holds only the value 1, and it is queried once.'],
  'edge-last-value-first': ['lastValueFirst', 'Example: the last value of a four-item list is the first query.'],
  'edge-first-value-first': ['firstValueFirst', 'Example: the value 1 is queried first, then the value 4.'],
  'edge-front-repeat': ['frontRepeat', 'Example: the same value is queried three times in a row.'],
  'edge-shift-changes-later': ['shiftChangesLater', 'Example: a value is queried again after another value moved in front of it.'],
  'edge-two-value-alternation': ['twoValueAlternation', 'Example: two values alternate in a two-item list.'],
  'edge-back-each-time': ['backEachTime', 'Example: a three-item list where each query asks for the value at the back.'],
  'edge-max-size': ['maxSize', 'Example: the largest list, with a query for 12 and then a query for 1.'],
};

const cellStyle = (hot, moved) => ({
  minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: hot ? '2px solid var(--primary)' : moved ? '1px dashed var(--primary)' : '1px solid var(--border)',
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  fontWeight: hot ? 700 : 400,
});

const th = { padding: '4px 10px', border: '1px solid var(--border)', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)' };
const listStyle = { listStyle: 'none', paddingLeft: 0, display: 'grid', gap: 8 };

// One record per query: the list before it, the position read, and the list after the move to the front.
function stepsOf(frames) {
  const steps = [];
  frames.forEach((frame, i) => {
    if (frame.kind !== 'find') return;
    steps.push({
      index: steps.length,
      query: frame.snapshot.query,
      position: frame.snapshot.position,
      before: frame.snapshot.perm,
      after: frames[i + 1]?.snapshot.perm ?? frame.snapshot.perm,
    });
  });
  return steps;
}

// A row of list cells. Highlights the query, dashes cells that moved right, and shades the first `checked` cells.
function ListRow({ label, perm, query = null, moved = [], checked = 0 }) {
  return <div role="img" aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {perm.map((v, i) => {
      const hot = v === query;
      const style = cellStyle(hot, moved.includes(v));
      if (!hot && i < checked) style.background = 'var(--surface2)';
      return <div key={v} style={style}><div>{v}</div><small>pos {i}</small></div>;
    })}
  </div>;
}

// Before and after one move to the front. The entries that were ahead of the query shift one slot right.
function MoveStep({ step }) {
  return <figure style={{ margin: '8px 0' }}>
    <ListRow label={`Before query ${step.query}`} perm={step.before} query={step.query} />
    <figcaption>
      Query {step.query} is read at position {step.position} and recorded. Dashed cells below moved one slot right.
    </figcaption>
    <ListRow label={`After query ${step.query}`} perm={step.after} query={step.query} moved={step.before.slice(0, step.position)} />
  </figure>;
}

// The list after each query, one row per query.
function Timeline({ steps }) {
  return <ol style={listStyle}>
    {steps.map(step => <li key={step.index}>
      <small>after query {step.query} (recorded {step.position})</small>
      <ListRow label={`List after query ${step.query}`} perm={step.after} query={step.query} />
    </li>)}
  </ol>;
}

// Query and recorded position for each step.
function AnswerTable({ steps }) {
  return <table aria-label="Query and recorded position" style={{ borderCollapse: 'collapse', fontSize: 14 }}>
    <thead><tr><th style={th}>query</th><th style={th}>position</th></tr></thead>
    <tbody>{steps.map(step => <tr key={step.index}><td style={th}>{step.query}</td><td style={th}>{step.position}</td></tr>)}</tbody>
  </table>;
}

// The starting list 1 through m, with the queries as a sequence.
function InputPicture({ input }) {
  const start = Array.from({ length: input.m }, (_, i) => i + 1);
  return <>
    <ListRow label="Starting list" perm={start} />
    <div aria-label="Queries in order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', color: 'var(--text)' }}>
      <span>Queries, in order:</span>
      {input.queries.map((q, i) => <span key={i} style={cellStyle(false, false)}>{q}</span>)}
    </div>
  </>;
}

// Scan picture: each query scans the cells up to its value, then shifts the cells before it.
function ScanPicture({ run }) {
  return <ol style={listStyle}>
    {stepsOf(run.frames).map(step => <li key={step.index}>
      <ListRow label={`Scan for query ${step.query}`} perm={step.before} query={step.query} checked={step.position + 1} />
      <small>Query {step.query}: scanned {step.position + 1} cells, then shifted {step.position} of them.</small>
    </li>)}
  </ol>;
}

// Linked-list picture: the walk from the head visits the nodes before the query, and the query node is highlighted.
function ChainPicture({ run }) {
  return <ol style={listStyle}>
    {stepsOf(run.frames).map(step => <li key={step.index}>
      <small>Before query {step.query}: the walk from the head visits {step.position + 1} nodes.</small>
      <div aria-label={`Linked list before query ${step.query}`} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', fontFamily: 'monospace', color: 'var(--text)' }}>
        <span>head</span>
        {step.before.map((v, i) => <span key={v} style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
          <span>→</span>
          <span style={{ ...cellStyle(v === step.query, false), ...(i < step.position ? { background: 'var(--surface2)' } : {}) }}>{v}</span>
        </span>)}
        <span>→ null</span>
      </div>
    </li>)}
  </ol>;
}

// Timestamp picture: each value's time stamp is the query number of its last request, and 0 means never asked.
function TimestampPicture({ run }) {
  const steps = stepsOf(run.frames);
  const final = steps.at(-1).after;
  const queries = run.input.queries;
  const stamp = v => queries.reduce((t, q, i) => (q === v ? i + 1 : t), 0);
  return <>
    <ListRow label="Final list with time stamps" perm={final} />
    <table aria-label="Time stamps" style={{ borderCollapse: 'collapse', fontSize: 14 }}>
      <thead><tr><th style={th}>value</th><th style={th}>last asked at query</th><th style={th}>front-to-back position</th></tr></thead>
      <tbody>{final.map((v, i) => <tr key={v}><td style={th}>{v}</td><td style={th}>{stamp(v)}</td><td style={th}>{i}</td></tr>)}</tbody>
    </table>
  </>;
}

// Frame-level picture for the implementation scenes: the list at this frame, with the query and recorded position.
function StepState({ step, run }) {
  const frames = run.frames;
  const i = frames.indexOf(step);
  const { perm = [], query = null, position = null } = step.snapshot ?? {};
  if (step.kind === 'move') {
    const before = frames[i - 1]?.snapshot.perm ?? perm;
    return <>
      <p><strong>{step.message}</strong></p>
      <MoveStep step={{ query, position, before, after: perm }} />
    </>;
  }
  if (step.kind === 'find') return <>
    <p><strong>{step.message}</strong></p>
    <ListRow label="Current list" perm={perm} query={query} checked={position} />
    <small>Position {position} is recorded before anything moves.</small>
  </>;
  if (step.kind === 'done') return <>
    <p><strong>{step.message}</strong></p>
    <AnswerTable steps={stepsOf(frames)} />
    <ListRow label="Final list" perm={perm} />
  </>;
  return <>
    <p><strong>{step.message}</strong></p>
    <ListRow label="Starting list" perm={perm} />
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a size and a list of queries. The output is one zero-based position per query.</p>
    <InputPicture input={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>Each query gives one position, read before that query moves its value.</p>
    <AnswerTable steps={stepsOf(run.frames)} />
    <output aria-label="Expected answer">{`[${run.result.join(', ')}]`}</output>
  </>;
  if (id === 'move-rule') {
    const step = stepsOf(run.frames)[0];
    return step ? <MoveStep step={step} /> : null;
  }
  if (id === 'position-rule' || id === 'list-state' || id === 'why-recent-first') {
    return <Timeline steps={stepsOf(run.frames)} />;
  }
  if (id === 'shift-effect') {
    const steps = stepsOf(run.frames);
    const step = steps.find(s => s.position > 0) ?? steps[0];
    return step ? <MoveStep step={step} /> : null;
  }
  if (EDGE_SCENES[id]) {
    const [key, caption] = EDGE_SCENES[id];
    return <>
      <p>{caption}</p>
      {stepsOf(buildTrace(edgeExamples[key]).frames).map(step => <MoveStep key={step.index} step={step} />)}
    </>;
  }
  if (id === 'scan-and-shift') return <ScanPicture run={run} />;
  if (id === 'linked-list-index') return <ChainPicture run={run} />;
  if (id === 'fenwick-timestamps') return <TimestampPicture run={run} />;
  if (id === 'chosen-strategy') return <>
    <Timeline steps={stepsOf(run.frames)} />
    <output aria-label="Chosen approach result">{`Answers: [${run.result.join(', ')}]`}</output>
  </>;
  if (beat?.step) return <StepState step={beat.step} run={run} />;
  return null;
}
