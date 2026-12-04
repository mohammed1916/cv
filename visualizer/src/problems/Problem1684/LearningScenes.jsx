// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from a fixed edge input that is run through the same solver.
import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES, countedWords, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const TRACE_PHASE = { 'trace-start': 'start', 'trace-letter': 'letter', 'trace-reject': 'reject', 'trace-accept': 'accept', 'trace-done': 'done' }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

function AllowedSet({ allowed }) {
  return <div className="guided-learning__pieces" aria-label="Allowed letters">
    {[...allowed].map(letter => <Chip key={letter} label={letter} />)}
  </div>
}

function WordTable({ run }) {
  const counted = countedWords(run)
  return <table className="guided-table" aria-label="Word verdicts">
    <thead><tr><th>Word</th><th>Verdict</th></tr></thead>
    <tbody>{run.input.words.map((word, i) => <tr key={i}>
      <td>{word}</td><td>{counted.has(i) ? 'consistent' : 'not consistent'}</td>
    </tr>)}</tbody>
  </table>
}

function TraceView({ run, phase }) {
  const frame = run.frames.filter(f => f.phase === phase).at(-1)
  if (!frame) return <p role="status">This input never reaches this step.</p>
  const { word, charIndex, outcome, count } = frame.snapshot
  return <>
    <p role="status">{frame.message}</p>
    {word !== null && <div aria-label="Current word" className="guided-learning__pieces">
      {[...word].map((ch, i) => <Chip key={i} label={ch} tone={i === charIndex ? (outcome === 'rejected' ? 'reject' : 'current') : i < charIndex ? 'ok' : 'wait'} />)}
    </div>}
    <output aria-label="Consistent count">Consistent words so far: <strong>{count}</strong></output>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (EDGE_EXAMPLES[id]) {
    const edge = buildTrace(EDGE_EXAMPLES[id])
    return <><AllowedSet allowed={edge.input.allowed} /><WordTable run={edge} /></>
  }
  if (TRACE_PHASE[id]) return <TraceView run={run} phase={TRACE_PHASE[id]} />
  if (!run) return null
  return <><AllowedSet allowed={run.input.allowed} /><WordTable run={run} /></>
}
