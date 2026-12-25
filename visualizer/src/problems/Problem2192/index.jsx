import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import AncestorView from './AncestorView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2192',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with n and edges, e.g. {"n":4,"edges":[[0,1],[0,2],[1,3],[2,3]]}',
  url: 'https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/',
  complexity: 'O(n * (n + m)) time in the worst case for ancestor sets, and O(n^2) space. The page caps the graph at 8 nodes.',
  question: "For each node in a directed acyclic graph, list all of its ancestors in sorted order.",
  approaches: [
    { name: "Topological propagation of ancestor sets", intuition: "Process nodes in topological order; each child inherits its parent's ancestors plus the parent itself.", time: "O(V * E)", space: "O(V^2)" },
  ],
  examples: [
    { label: 'Diamond', input: '{"n":4,"edges":[[0,1],[0,2],[1,3],[2,3]]}' },
    { label: 'Chain', input: '{"n":3,"edges":[[0,1],[1,2]]}' },
    { label: 'No edges', input: '{"n":2,"edges":[]}' },
    { label: 'Smallest graph', input: '{"n":1,"edges":[]}' },
    { label: 'Largest tree', input: '{"n":8,"edges":[[0,1],[0,2],[1,3],[2,4],[3,5],[4,6],[5,7]]}' },
    { label: 'Long run: eight nodes, branching', input: '{"n":8,"edges":[[0,1],[0,2],[1,3],[2,4],[3,5],[3,6],[5,7]]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <AncestorView run={run} step={step} />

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

export default function Problem2192Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
