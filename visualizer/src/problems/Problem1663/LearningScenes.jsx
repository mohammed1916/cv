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

// Budget bar for one frame: placed value, reserve kept for the earlier positions, and spare value still free.
function BudgetBar({ total, budget, position }) {
  const pct = v => `${Math.max(0, (v / total) * 100)}%`
  const reserve = position == null ? 0 : Math.min(position, budget)
  const spare = Math.max(0, budget - reserve)
  const seg = (label, width, background, color) => <div title={label} style={{ width: pct(width), background, color, fontFamily: 'monospace', fontSize: '0.75rem', textAlign: 'center', overflow: 'hidden', whiteSpace: 'nowrap' }}>{width > 0 ? `${label} ${width}` : ''}</div>
  return <div aria-label={`Budget ${total}: placed ${total - budget}, reserved ${reserve}, spare ${spare}`} style={{ display: 'flex', width: '100%', minHeight: 24, border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
    {seg('placed', total - budget, 'var(--surface2)', 'var(--text)')}
    {seg('reserved', reserve, 'var(--surface)', 'var(--text)')}
    {seg('spare', spare, 'var(--primary)', 'var(--on-primary, #fff)')}
  </div>
}

// Cells for one frame: letters placed so far, each with its value, and the current position outlined.
function FrameCells({ frame, n }) {
  const { chars, position } = frame.snapshot
  return <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {Array.from({ length: n }, (_, i) => {
      const ch = chars[i]
      const placed = ch !== '?'
      return <span key={i} style={{ ...chip, minWidth: 40, textAlign: 'center', background: placed ? 'var(--surface2)' : 'transparent', outline: i === position ? '2px solid var(--primary)' : 'none' }}>
        {placed ? ch : '?'} <small>{i}</small>
      </span>
    })}
  </div>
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
      {frames.map((frame, i) => <div key={i}>
        <p role="status">{frame.message}</p>
        <FrameCells frame={frame} n={n} />
        <BudgetBar total={k} budget={frame.snapshot.budget} position={frame.snapshot.position} />
      </div>)}
      <Positions run={run} highlight={frames.at(-1)?.snapshot.position ?? null} />
    </>;
  }
  return <Positions run={run} />;
}
