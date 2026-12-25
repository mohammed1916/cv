import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1938',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with parents and queries (e.g. {"parents":[-1,0,0,2],"queries":[[3,1],[1,3]]})',
  url: 'https://leetcode.com/problems/maximum-genetic-difference-query/',
  complexity: 'O((n + q) · B) time with a binary trie of B bits (18 for the official value bound). The visualization uses the same trie walk over a short root path.',
  question: "For each query, find the largest value of a node's genetic value xor a given value, over the path from the root to that node.",
  approaches: [
    { name: "DFS with a binary trie", intuition: "Walk the tree while keeping the values on the current root path in a binary trie with counts, then answer each query greedily.", time: "O((n + q) log V)", space: "O(n log V)" },
  ],
  examples: [
    { label: 'Branching tree', input: '{"parents":[-1,0,0,2],"queries":[[3,1],[1,3]]}' },
    { label: 'Chain', input: '{"parents":[-1,0,1,2],"queries":[[3,2],[2,0]]}' },
    { label: 'Single node', input: '{"parents":[-1],"queries":[[0,5]]}' },
    { label: 'Two children of the root', input: '{"parents":[-1,0,0],"queries":[[1,0],[2,0]]}' },
    { label: 'Long run: eight nodes', input: '{"parents":[-1,0,0,0,2,4,0,2],"queries":[[2,27],[0,17],[6,55],[4,13],[2,19],[0,9],[6,47],[4,5]]}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <p>Parent array: <code>{JSON.stringify(run.input.parents)}</code></p>
      <div aria-label="Root path in the trie" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
        <strong>Values on the path (root first):</strong>
        {step.path.length === 0 && <em>empty</em>}
        {step.path.map((v, i) => <span key={i} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', background: v === step.node ? 'var(--primary)' : 'var(--surface2)', fontFamily: 'monospace' }}>{v} = {v.toString(2).padStart(4, '0')}</span>)}
      </div>
      {step.query && <p>Query {step.query[0]} asks for value {step.query[1]} ({step.query[1].toString(2).padStart(4, '0')}). Best XOR: <strong>{step.pick}</strong></p>}
      <table aria-label="Answers so far" style={{ borderCollapse: 'collapse' }}>
        <thead><tr><th>Query</th><th>Answer</th></tr></thead>
        <tbody>{run.input.queries.map((q, i) => <tr key={i}><td>{i}: node {q[0]}, value {q[1]}</td><td>{step.answers[i] ?? '·'}</td></tr>)}</tbody>
      </table>
      {step.result !== undefined && <output aria-label="Answers">Answers: {step.result.join(', ')}</output>}
    </>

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

export default function Problem1938Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
