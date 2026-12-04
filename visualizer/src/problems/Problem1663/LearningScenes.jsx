import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)' }

// Letters of the answer, one chip per position, with the value each letter carries.
function Positions({ run, highlight }) {
  return <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }} role="img" aria-label="Answer positions">
    {[...run.result].map((ch, i) => <span key={i} style={{ ...chip, background: i === highlight ? 'var(--surface2)' : 'transparent', outline: i === highlight ? '2px solid var(--primary)' : 'none' }}>
      {ch} <small>(value {ch.charCodeAt(0) - 96})</small>
    </span>)}
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const { n, k } = run.input;
  const id = scene.id;

  if (id === 'problem-input-output') return <>
    <p>Input: n = {n} and k = {k}. Output: a string of {n} lowercase letters whose values sum to {k}.</p>
    <Positions run={run} />
  </>;
  if (id === 'problem-goal') return <>
    <p>Dictionary order decides the winner. The first letter that differs settles the comparison.</p>
    <p>Answer for this input: <code>{run.result}</code></p>
  </>;
  if (id === 'req-letter-range') return <>
    <p>Letter values run from 1 (a) to 26 (z). Total budget {k} across {n} positions.</p>
    <Positions run={run} />
  </>;
  if (id === 'req-exact-sum') return <>
    <p>The sum of the values must equal {k}. Sum of this answer: {[...run.result].reduce((s, c) => s + c.charCodeAt(0) - 96, 0)}.</p>
  </>;
  if (id === 'req-lexicographic') return <>
    <p>Compare two candidates position by position. The one with the smaller letter at the first difference wins.</p>
    <Positions run={run} />
  </>;
  if (id.startsWith('edge-')) return <>
    <p>Edge example: n = {n}, k = {k}.</p>
    <Positions run={run} />
    <p>Answer: <code>{run.result}</code></p>
  </>;
  if (id.startsWith('intuition-')) return <>
    <p>Reserve one unit for each earlier position, then give the rest to the current one.</p>
    <Positions run={run} />
  </>;
  if (id.startsWith('alt-')) return <>
    <p>Compare this alternative with the back-first answer <code>{run.result}</code>.</p>
  </>;
  if (id === 'select-back-fill') return <>
    <p>Chosen: fill from the back, capping each letter at z.</p>
    <Positions run={run} />
  </>;
  if (id.startsWith('impl-')) {
    const phase = { 'impl-start': 'start', 'impl-place': 'place', 'impl-done': 'done' }[id];
    const frames = run.frames.filter(frame => frame.phase === phase);
    return <>
      {frames.map((frame, i) => <p key={i} role="status">{frame.message}</p>)}
      <Positions run={run} highlight={frames.at(-1)?.snapshot.position ?? null} />
    </>;
  }
  return <Positions run={run} />;
}
