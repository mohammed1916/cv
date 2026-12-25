import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1409',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Permutation size and queries (JSON object)',
  url: 'https://leetcode.com/problems/queries-on-a-permutation-with-key/',
  complexity: 'O(m * q) time for q queries over m values, because each query searches and reshuffles the list.',
  question: 'Process queries that move each value to the front and report its position.',
  intuition: 'Read each position before the move, then move the value to the front. Every move shifts the entries ahead of it, so the list itself is the state that carries over from one query to the next.',
  approaches: [
    { name: 'Simulate the list', intuition: 'Find, record and move each value in a list for every query.', time: 'O(m q)', space: 'O(m)' },
  ],
  examples: [
    { label: 'Mixed queries', input: '{"m":5,"queries":[5,4,1,4]}' },
    { label: 'Front repeat', input: '{"m":4,"queries":[2,2,2]}' },
    { label: 'Single item', input: '{"m":1,"queries":[1]}' },
    { label: 'Shift changes a later answer', input: '{"m":4,"queries":[3,1,3]}' },
    { label: 'Back of the list each time', input: '{"m":3,"queries":[3,2,1]}' },
    { label: 'Longer run', input: '{"m":12,"queries":[12,1,7,12,3,3,9,1,11,2,5,10]}' },
  ],
}

const tile = { minWidth: 44, padding: 12, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', background: 'var(--surface2)' }

const renderVisual = ({ run, step }) => {
  const { perm, query, position } = step.snapshot
  const upto = run.frames.indexOf(step)
  const answers = []
  for (let k = 0; k <= upto; k++) {
    const f = run.frames[k]
    if (f.phase === 'inspect') answers.push({ query: f.snapshot.query, position: f.snapshot.position })
  }
  return <>
    <p style={{ color: 'var(--text)' }}>{query === null ? 'Each query is looked up, its position is recorded, then the value moves to the front.' : `Looking up ${query}, found at position ${position}. It will move to the front next.`}</p>
    <div role="img" aria-label="Current permutation" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
      {perm.map((v, i) => <div key={v} style={{ ...tile, borderWidth: v === query ? 2 : 1, borderColor: v === query ? 'var(--primary)' : 'var(--border)', fontWeight: v === query ? 700 : 400 }}>
        <div>{v}</div><small>pos {i}</small>
      </div>)}
    </div>
    <table aria-label="Answers so far" style={{ borderCollapse: 'collapse', color: 'var(--text)', fontSize: 14 }}>
      <thead><tr><th style={tile}>query</th><th style={tile}>position</th></tr></thead>
      <tbody>{answers.length ? answers.map((a, i) => <tr key={i}><td style={tile}>{a.query}</td><td style={tile}>{a.position}</td></tr>)
        : <tr><td style={tile} colSpan={2}>No queries yet</td></tr>}</tbody>
    </table>
  </>
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function AlgorithmPage() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p><strong>{step.message}</strong></p>
      <p>Positions are read before the move, and each move changes the answers to later queries.</p>
      <p>Moving a found value to the front is the only update, so the list always holds the current order of values for the next query.</p>
    </>} />
}
