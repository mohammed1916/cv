import { TEXT, IMPLEMENTATION, EDGE_CASES, edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const tile = { minWidth: 46, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }

// A row of values with the dp value under each, so the reader sees the real table for a fixed input.
function Row({ nums, dp, window = [], current = null }) {
  return <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {nums.map((v, i) => <div key={i} style={{ ...tile, borderColor: i === current ? 'var(--primary)' : 'var(--border)', background: window.includes(i) ? 'var(--primary)' : 'transparent', color: window.includes(i) ? '#fff' : 'var(--text)' }}>
      <div>{v}</div><small>dp {dp?.[i] ?? '-'}</small>
    </div>)}
  </div>
}

function Text({ id }) {
  return <>{TEXT[id].map((sentence, i) => <p key={i} style={{ color: 'var(--text)' }}>{sentence}</p>)}</>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (EDGE_CASES[id]) {
    const edge = EDGE_CASES[id];
    const trace = edgeRun(id);
    const final = trace.frames.at(-1).snapshot;
    return <>
      <Text id={id} />
      <Row nums={edge.input.nums} dp={final.dp} />
      <p style={{ color: 'var(--text)' }}>k = {edge.input.k}. Answer: {trace.result}.</p>
    </>;
  }
  if (IMPLEMENTATION[id]) {
    const step = beat?.step;
    if (!step) return <p role="status" style={{ color: 'var(--text)' }}>{beat?.narration ?? 'Nothing to show for this step.'}</p>;
    const { nums } = run.input;
    const { dp = [], window = [], answer } = step.snapshot;
    return <>
      <Row nums={nums} dp={dp} window={window} current={step.snapshot.current} />
      <p role="status" style={{ color: 'var(--text)' }}>{step.message}</p>
      <p style={{ color: 'var(--text)' }}>{answer === null ? 'Answer: not yet set.' : `Best answer so far: ${answer}`}</p>
    </>;
  }
  return <Text id={id} />;
}
