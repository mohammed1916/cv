import { buildTrace } from './algorithm';
import { EDGE_CASES, OPERATIONS, mod, getLearningSteps } from './learningSteps';

export { getLearningSteps };

// Class counts as a row of cells. Highlighted classes are the ones the current step compares.
function ClassRow({ counts, highlight = [] }) {
  return <table className="guided-table" aria-label="Remainder class counts">
    <thead><tr><th>Class</th>{counts.map((_, r) => <th key={r}>{r}</th>)}</tr></thead>
    <tbody><tr><th>Count</th>{counts.map((c, r) => <td key={r} data-class={r} data-highlight={highlight.includes(r) || undefined}
      style={highlight.includes(r) ? { fontWeight: 700 } : undefined}>{c}</td>)}</tr></tbody>
  </table>;
}

function ValueRemainders({ arr, k, active }) {
  return <div className="guided-learning__pieces">
    {arr.map((value, i) => <span key={i} className="guided-learning__piece" data-active={i === active || undefined}>
      {value} → {mod(value, k)}
    </span>)}
  </div>;
}

// An edge scene replays its own fixed input, so the picture does not depend on the current input.
function EdgeScene({ edge, beat }) {
  const run = buildTrace(edge.input);
  const counts = run.frames.at(-1).snapshot.counts;
  return <>
    <p>{beat.narration}</p>
    <p>Input: arr = [{edge.input.arr.join(', ')}], k = {edge.input.k}. Each value shows its remainder after the arrow.</p>
    <ValueRemainders arr={edge.input.arr} k={edge.input.k} />
    <ClassRow counts={counts} />
    <p role="status">Answer: {String(run.result)}</p>
  </>;
}

function InputOutput({ run, beat }) {
  return <>
    <p>{beat.narration}</p>
    <p>Current input: arr = [{run.input.arr.join(', ')}], k = {run.input.k}.</p>
  </>;
}

function ResultScene({ run, beat }) {
  return <>
    <p>{beat.narration}</p>
    <p role="status">For this input the answer is {String(run.result)}.</p>
  </>;
}

// A scene with one line of prose and one picture of the current trace.
function TextScene({ run, beat, children }) {
  return <>
    <p>{beat.narration}</p>
    {children}
    {run && <ClassRow counts={run.frames.at(-1).snapshot.counts} />}
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES.find(c => c.id === scene.id);
  if (edge) return <EdgeScene edge={edge} beat={beat} />;
  if (scene.id === 'input-output') return run ? <InputOutput run={run} beat={beat} /> : <p>{beat.narration}</p>;
  if (scene.id === 'expected-result') return run ? <ResultScene run={run} beat={beat} /> : <p>{beat.narration}</p>;
  if (OPERATIONS[scene.id]) {
    const step = beat.step;
    const counts = step?.snapshot?.counts ?? run?.frames.at(-1).snapshot.counts ?? [];
    const highlight = [step?.snapshot?.remainder, step?.snapshot?.partner].filter(v => v !== null && v !== undefined);
    return <>
      <p>{beat.narration}</p>
      {run && step?.kind === 'count-value' && <ValueRemainders arr={run.input.arr} k={run.input.k} active={step.snapshot.index} />}
      {counts.length > 0 && <ClassRow counts={counts} highlight={highlight} />}
      {step?.kind === 'finish' && <p role="status">Result: {String(run?.result)}</p>}
    </>;
  }
  return <TextScene run={run} beat={beat}>{null}</TextScene>;
}
