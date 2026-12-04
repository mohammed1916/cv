// Scenes for the guided story. Pictures come from the same sorted letters and trace frames the walkthrough uses.
import { buildTrace } from './algorithm'
import { EDGE_CASES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const sortedPairs = (first, second) => {
  const a = [...first].sort()
  const b = [...second].sort()
  return a.map((letter, i) => ({ i, letter, other: b[i] }))
}

// Sorted letters side by side. The last column marks whether the first word is at least as large here.
function Pairs({ first, second }) {
  return <table className="guided-table" aria-label="Sorted letters by position">
    <thead><tr><th>Position</th><th>First, sorted</th><th>Second, sorted</th><th>First at least second</th></tr></thead>
    <tbody>{sortedPairs(first, second).map(({ i, letter, other }) => <tr key={i}>
      <td>{i}</td><td>{letter}</td><td>{other}</td><td>{letter >= other ? 'yes' : 'no'}</td>
    </tr>)}</tbody>
  </table>
}

function Verdict({ result }) {
  return <p role="status">Answer: <strong>{result ? 'true' : 'false'}</strong></p>
}

function Costs() {
  return <table className="guided-table" aria-label="Approach costs">
    <thead><tr><th>Approach</th><th>Time</th><th>Space</th></tr></thead>
    <tbody>
      <tr><td>Try every rearrangement</td><td>n factorial times n</td><td>O(n)</td></tr>
      <tr><td>Count the letters</td><td>O(n + 26)</td><td>O(26)</td></tr>
      <tr><td>Sort and compare</td><td>O(n log n)</td><td>O(n)</td></tr>
    </tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_CASES.find(item => item.id === id)
  if (edge) {
    const fixed = buildTrace(edge.input)
    return <>
      <p>{edge.input.first} and {edge.input.second}</p>
      <Pairs first={edge.input.first} second={edge.input.second} />
      <Verdict result={fixed.result} />
    </>
  }
  if (id.startsWith('impl-')) {
    const kind = { 'impl-start': 'start', 'impl-sort': 'sort', 'impl-compare': 'compare', 'impl-fail': 'fail', 'impl-done': 'done' }[id]
    const steps = (run?.frames ?? []).filter(frame => frame.phase === kind)
    return <>
      {steps.length ? steps.map((frame, k) => <p key={k} data-phase={frame.phase}>{frame.message}</p>) : <p>{beat?.narration}</p>}
      {run && kind !== 'start' && <Pairs first={run.input.first} second={run.input.second} />}
    </>
  }
  if (!run) return null
  if (id === 'input-output') return <table className="guided-table"><thead><tr><th>Word</th><th>Letters</th></tr></thead><tbody><tr><td>first</td><td>{run.input.first}</td></tr><tr><td>second</td><td>{run.input.second}</td></tr></tbody></table>
  if (id === 'expected-answer' || id === 'trace') return <Verdict result={run.result} />
  if (['brute-force', 'counting-letters', 'sort-and-compare', 'choose-sort'].includes(id)) return <Costs />
  if (['dominance-rule', 'sorted-pairing', 'position-test', 'either-direction'].includes(id)) return <Pairs first={run.input.first} second={run.input.second} />
  return null
}
