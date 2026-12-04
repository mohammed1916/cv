// Scene visuals for the guided story. Each picture is drawn from the trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps'

export { getLearningSteps } from './learningSteps'

const BUILD_PHASE = { 'build-start': 'start', 'build-prefix': 'prefix', 'build-suffix': 'suffix', 'build-compare': 'compare', 'build-count': 'count', 'build-done': 'done' }

function CountTable({ run }) {
  const s = run.input.s
  const { left, right } = run.frames.at(-1).snapshot
  return <table className="guided-table" aria-label="Distinct letter counts">
    <thead><tr><th>Pos</th><th>Letter</th><th>Prefix through pos</th><th>Suffix from pos</th></tr></thead>
    <tbody>{[...s].map((ch, i) => <tr key={i}><td>{i}</td><td>{ch}</td><td>{left[i]}</td><td>{right[i]}</td></tr>)}</tbody>
  </table>
}

function LetterRow({ s, mark }) {
  return <div className="guided-learning__pieces" aria-label="Letters">
    {[...s].map((ch, i) => <span key={i} className="guided-learning__piece" data-tone={mark?.(i)}>{i}:{ch}</span>)}
  </div>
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

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (EDGE_EXAMPLES[id]) {
    const edgeRun = buildTrace(parseInput(EDGE_EXAMPLES[id]))
    return <><LetterRow s={edgeRun.input.s} /><CountTable run={edgeRun} /><p>Good splits: <strong>{edgeRun.result}</strong></p></>
  }
  if (BUILD_PHASE[id]) return <PhaseRows run={run} phase={BUILD_PHASE[id]} />
  if (id === 'problem-input' || id === 'requirement-letters') return <LetterRow s={run.input.s} />
  if (id === 'requirement-split') return <LetterRow s={run.input.s} mark={i => (i === 0 ? 'split' : undefined)} />
  if (id === 'requirement-distinct' || id === 'intuition-growth' || id === 'intuition-scan' || id === 'alt-recount' || id === 'alt-moving' || id === 'alt-prefix-suffix' || id === 'intuition-compare') return <CountTable run={run} />
  if (id === 'problem-goal' || id === 'requirement-count' || id === 'select-prefix-suffix') return <p>Answer for this input: <strong>{run.result}</strong></p>
  return null
}
