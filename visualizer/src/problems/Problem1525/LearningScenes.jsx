// Scene visuals for the guided story. Each picture is drawn from the trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps'

export { getLearningSteps } from './learningSteps'

const BUILD_PHASE = { 'build-start': 'start', 'build-prefix': 'prefix', 'build-suffix': 'suffix', 'build-compare': 'compare', 'build-count': 'count', 'build-done': 'done' }

// One cell per letter. The pointer marks the current position, and the split gap is drawn between cells.
function CellStrip({ s, pos = null, split = null, left = null, right = null }) {
  return <div className="guided-learning__pieces" aria-label="Letter cells">
    {[...s].map((ch, i) => <span key={i} className="guided-learning__piece" data-tone={i === pos ? 'current' : undefined} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginRight: split === i ? 14 : 4, borderRight: split === i ? '2px dashed currentColor' : undefined, paddingRight: split === i ? 6 : 0 }}>
      <strong>{ch}</strong>
      <small>{i}</small>
      {left && <small>L {left[i] ?? '-'}</small>}
      {right && <small>R {right[i] ?? '-'}</small>}
      {i === pos && <small aria-hidden="true">^</small>}
    </span>)}
  </div>
}

// Two rows of counts: the prefix tally that fills left to right, and the suffix tally that fills right to left.
function TallyBars({ s, left, right }) {
  return <div aria-label="Tallies" style={{ display: 'grid', gap: 4 }}>
    <div>Prefix distinct: {[...s].map((_, i) => <span key={i} style={{ display: 'inline-block', width: 22, textAlign: 'center', opacity: left[i] == null ? 0.25 : 1 }}>{left[i] ?? '·'}</span>)}</div>
    <div>Suffix distinct: {[...s].map((_, i) => <span key={i} style={{ display: 'inline-block', width: 22, textAlign: 'center', opacity: right[i] == null ? 0.25 : 1 }}>{right[i] ?? '·'}</span>)}</div>
  </div>
}

function CountTable({ run }) {
  const s = run.input.s
  const { left, right } = run.frames.at(-1).snapshot
  return <table className="guided-table" aria-label="Distinct letter counts">
    <thead><tr><th>Pos</th><th>Letter</th><th>Prefix through pos</th><th>Suffix from pos</th></tr></thead>
    <tbody>{[...s].map((ch, i) => <tr key={i}><td>{i}</td><td>{ch}</td><td>{left[i]}</td><td>{right[i]}</td></tr>)}</tbody>
  </table>
}

function PhaseRows({ run, phase }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p role="status">No frames for this phase: the running total stays at 0.</p>
  return <table className="guided-table" aria-label={`${phase} frames`}>
    <thead><tr><th>Step</th><th>Value</th></tr></thead>
    <tbody>{frames.map((frame, k) => <tr key={k}>
      <td>{frame.snapshot.pos ?? '-'}</td>
      <td>{phase === 'prefix' ? frame.snapshot.left[frame.snapshot.pos] : phase === 'suffix' ? frame.snapshot.right[frame.snapshot.pos] : phase === 'compare' ? `${frame.snapshot.left[frame.snapshot.pos]} vs ${frame.snapshot.right[frame.snapshot.pos + 1]}` : frame.snapshot.good}</td>
    </tr>)}</tbody>
  </table>
}

// Build-phase picture: the cells, the current pointer, and the tallies as they stand at that frame.
function BuildView({ run, phase }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  const last = frames.at(-1)
  if (!last) return <PhaseRows run={run} phase={phase} />
  const { pos, left, right, split, good } = last.snapshot
  const s = run.input.s
  return <>
    <CellStrip s={s} pos={pos} split={split} left={left} right={right} />
    <TallyBars s={s} left={left} right={right} />
    {phase === 'compare' || phase === 'count'
      ? <p role="status">Split after {split}: left {left[split]} vs right {right[split + 1]} {last.matched ? '(equal, good)' : '(not equal)'}. Good so far: <strong>{good}</strong></p>
      : <p role="status">Running total of good splits: <strong>{good}</strong></p>}
    <PhaseRows run={run} phase={phase} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (EDGE_EXAMPLES[id]) {
    const edgeRun = buildTrace(parseInput(EDGE_EXAMPLES[id]))
    return <><CellStrip s={edgeRun.input.s} /><CountTable run={edgeRun} /><p>Good splits: <strong>{edgeRun.result}</strong></p></>
  }
  if (BUILD_PHASE[id]) return <BuildView run={run} phase={BUILD_PHASE[id]} />
  if (id === 'problem-input' || id === 'requirement-letters') return <CellStrip s={run.input.s} />
  if (id === 'requirement-split') return <CellStrip s={run.input.s} split={0} />
  if (id === 'requirement-distinct' || id === 'intuition-growth' || id === 'intuition-scan' || id === 'alt-recount' || id === 'alt-moving' || id === 'alt-prefix-suffix' || id === 'intuition-compare') return <><CellStrip s={run.input.s} left={run.frames.at(-1).snapshot.left} right={run.frames.at(-1).snapshot.right} /><CountTable run={run} /></>
  if (id === 'problem-goal' || id === 'requirement-count' || id === 'select-prefix-suffix') return <p>Answer for this input: <strong>{run.result}</strong></p>
  return null
}
