// Scenes for the guided story of Nim Game (Problem 292). Every picture is drawn from the same run
// the walkthrough uses: the stone count, the remainder after dividing by four and the returned answer.
import { buildTrace, parseInput } from './algorithm.js'

// Piles up to this size are drawn stone by stone; larger piles are shown as counts.
const DRAW_LIMIT = 24
const MOVES = [1, 2, 3]

const SCENE_TEXT = {
  'input-output': 'The input is one number, the stone count n. The output is true when the first player can force a win and false otherwise. Both players take turns, and whoever takes the last stone wins.',
  'rule-take-one-to-three': 'Each turn removes 1, 2 or 3 stones from the pile. The moves shown below are the only legal choices for the player to move on this pile.',
  'rule-pairing': 'A pile that is a multiple of four is losing for the player to move. Whatever amount x the player takes, the opponent takes 4 minus x, so every round removes exactly four stones. The player who faces the pile at a multiple of four therefore never takes the last stone.',
  'edge-multiple-of-four': 'A pile of 12 is a multiple of four, so the first player cannot force a win. Every opening move can be answered by a move that restores a multiple of four.',
  'edge-small-pile': 'A pile of 1, 2 or 3 is won at once: the first player takes the whole pile and the opponent has no stone left to take.',
  'edge-large-pile': 'A pile of 1,000,000,007 leaves remainder 3 when divided by four. The rule still applies to any size, so the answer needs one remainder and no simulation.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-remainder': frame => frame.phase === 'group',
  'impl-return': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the stone count and do a single check. No move is simulated.',
  'impl-remainder': 'Divide the pile into groups of four. The leftover stones decide the first move.',
  'impl-return': 'Return whether the remainder is non-zero. A non-zero remainder means the first player can take it and leave a multiple of four.',
}

export const edgeExamples = [
  { sceneId: 'edge-multiple-of-four', label: 'Pile of 12', input: '12' },
  { sceneId: 'edge-small-pile', label: 'Pile of 3', input: '3' },
  { sceneId: 'edge-large-pile', label: 'Pile of 1,000,000,007', input: '1000000007' },
]

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

// Narration for each scene. Implementation scenes use the trace frames that match one code step.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const stoneStyle = (kind) => {
  const base = { display: 'block', height: 22, borderRadius: 5, border: '1px solid var(--border)' }
  if (kind === 'taken') return { ...base, background: '#f97316', borderColor: '#c2410c' }
  if (kind === 'rest') return { ...base, background: 'var(--primary)', borderColor: 'var(--primary)' }
  return { ...base, background: 'var(--surface)' }
}

// Draws the pile in groups of four. The leftover stones (the remainder) are highlighted, and so are
// the stones taken on the first move when the pile is winning.
function Pile({ n, showRemainder = false, showTake = false }) {
  if (n > DRAW_LIMIT) {
    const remainder = n % 4
    return <div aria-label={`Pile of ${n}`} style={{ margin: '8px 0' }}>
      <p><strong>{n.toLocaleString('en-US')} stones</strong>: {Math.floor(n / 4)} full group(s) of four{showRemainder ? ` and a remainder of ${remainder}` : ''}.</p>
    </div>
  }
  const remainder = n % 4
  const remainderStart = n - remainder
  const take = showTake && remainder !== 0 ? remainder : 0
  const stones = Array.from({ length: n }, (_, index) => index)
  return <figure aria-label={`Pile of ${n}`} style={{ margin: '8px 0' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, minmax(0, 1fr))', gap: 6, padding: 8, borderRadius: 6, background: 'var(--surface)' }}>
      {stones.map(index => {
        const inRemainder = showRemainder && index >= remainderStart
        const taken = take > 0 && index >= remainderStart && index < remainderStart + take
        const kind = taken ? 'taken' : inRemainder ? 'rest' : 'plain'
        return <span key={index} title={`stone ${index + 1}`} style={stoneStyle(kind)} />
      })}
    </div>
    <figcaption>
      {Math.floor(n / 4)} full group(s) of four{showRemainder ? `, remainder ${remainder}` : ''}.
    </figcaption>
  </figure>
}

function LegalMoves({ n }) {
  return <ul aria-label="Legal moves">
    {MOVES.filter(take => take <= n).map(take => <li key={take}>Take {take}: the opponent faces {n - take} stone(s).</li>)}
  </ul>
}

// For a losing pile the opponent can always answer x with 4 minus x, so each round removes four.
function PairingTable() {
  const pairs = [[1, 3], [2, 2], [3, 1]]
  return <table aria-label="Answering moves">
    <thead><tr><th>First player takes</th><th>Opponent answers with</th><th>Stones removed in the round</th></tr></thead>
    <tbody>{pairs.map(([x, y]) => <tr key={x}><td>{x}</td><td>{y}</td><td>{x + y}</td></tr>)}</tbody>
  </table>
}

function EdgeExample({ example }) {
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <Pile n={sample.input} showRemainder={sample.input <= DRAW_LIMIT} showTake={sample.result} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (example) return <EdgeExample example={example} />
  if (!run) return null
  const n = run.input
  const remainder = n % 4
  switch (scene.id) {
    case 'input-output':
      return <>
        <Pile n={n} />
        <p>Result for the current input: <output>{String(run.result)}</output></p>
      </>
    case 'rule-take-one-to-three':
      return <>
        <Pile n={n} />
        <LegalMoves n={n} />
      </>
    case 'rule-pairing':
      return <>
        <PairingTable />
        <p>{remainder === 0
          ? `This pile of ${n} is a multiple of four, so every answer above keeps the rounds in step.`
          : `This pile of ${n} leaves remainder ${remainder}, so the first player can take ${remainder} and reach a multiple of four.`}</p>
      </>
    case 'impl-start':
      return <Pile n={n} />
    case 'impl-remainder':
      return <Pile n={n} showRemainder />
    case 'impl-return':
      return <>
        <Pile n={n} showRemainder showTake={run.result} />
        <p>Result: <output>{String(run.result)}</output> (remainder {remainder} {run.result ? 'is not zero' : 'is zero'}).</p>
      </>
    default:
      return null
  }
}
