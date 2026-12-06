// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from a fixed edge input that is run through the same solver.
import { buildTrace } from './algorithm.js'
import { EDGE_EXAMPLES, countedWords, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const TRACE_PHASE = { 'trace-start': 'start', 'trace-letter': 'letter', 'trace-reject': 'reject', 'trace-accept': 'accept', 'trace-done': 'done' }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

// The allowed set as a lookup table. The letter being checked is highlighted, so the membership test is visible.
function AllowedSet({ allowed, checking = null, checkingOutside = false }) {
  return <div className="guided-learning__pieces" aria-label="Allowed letters">
    <span>Allowed set:</span>
    {[...allowed].map(letter => <Chip key={letter} label={letter} tone={letter === checking ? 'current' : undefined} />)}
    {checkingOutside && checking !== null && <Chip label={`${checking} (not in set)`} tone="reject" />}
  </div>
}

// Verdict per word at the moment shown. Words before the current one are settled, the current one is in progress.
function WordTable({ run, wordIndex = null, phase = 'done' }) {
  const counted = countedWords(run)
  const words = run.input.words
  const settledThrough = phase === 'done' ? words.length : wordIndex === null ? 0 : wordIndex
  return <table className="guided-table" aria-label="Word verdicts">
    <thead><tr><th>Word</th><th>Verdict</th></tr></thead>
    <tbody>{words.map((word, i) => {
      const current = i === wordIndex && phase !== 'done'
      const settled = i < settledThrough || (i === wordIndex && (phase === 'accept' || phase === 'reject'))
      const verdict = settled ? (counted.has(i) ? 'consistent' : 'not consistent') : current ? 'checking' : 'not checked yet'
      return <tr key={i} data-current={current || undefined} style={{ fontWeight: current ? 700 : 400 }}>
        <td>{word}</td><td>{verdict}</td>
      </tr>
    })}</tbody>
  </table>
}

function TraceView({ run, phase }) {
  const frame = run.frames.filter(f => f.phase === phase).at(-1)
  if (!frame) return <p role="status">This input never reaches this step.</p>
  const { word, wordIndex, charIndex, outcome, count, allowed } = frame.snapshot
  const letter = word !== null && charIndex !== null ? word[charIndex] : null
  return <>
    <p role="status">{frame.message}</p>
    <AllowedSet allowed={allowed.join('')} checking={letter} checkingOutside={outcome === 'rejected'} />
    {word !== null && <div aria-label="Current word" className="guided-learning__pieces">
      <span>Word {wordIndex + 1}:</span>
      {[...word].map((ch, i) => <Chip key={i} label={ch} tone={i === charIndex ? (outcome === 'rejected' ? 'reject' : 'current') : i < charIndex ? 'ok' : 'wait'} />)}
    </div>}
    <WordTable run={run} wordIndex={wordIndex} phase={phase} />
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
