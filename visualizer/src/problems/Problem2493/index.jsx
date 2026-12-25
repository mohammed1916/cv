import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Pieces', description: 'Handle each connected piece on its own.' },
    { id: 'bfs', label: 'Levels', description: 'Measure the levels from a start node in the piece.' },
    { id: 'piece', label: 'Piece total', description: 'Add the best level count for the piece.' },
    { id: 'conflict', label: 'Odd cycle', description: 'An edge inside one level makes grouping impossible.' },
    { id: 'done', label: 'Total', description: 'Return the total number of groups.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and edges, nodes labelled 1 to n (JSON)',
  url: 'https://leetcode.com/problems/divide-nodes-into-the-maximum-number-of-groups/',
  complexity: 'O(n * (n + E)) time with O(n + E) space. The visualization caps nodes at 6.',
  question: "Place nodes into level groups so every edge joins neighbouring levels, and maximise the number of groups.",
  approaches: [
    { name: "Breadth-first layering", intuition: "From each node, layer the component by distance and check that no edge joins one layer to itself.", time: "O(n * (n + E))", space: "O(n + E)" },
  ],
  examples: [
    { label: 'Path of five nodes', input: '{"n":5,"edges":[[5,1],[1,3],[3,2],[2,4]]}' },
    { label: 'Triangle', input: '{"n":3,"edges":[[1,2],[2,3],[3,1]]}' },
    { label: 'Single node', input: '{"n":1,"edges":[]}' },
    { label: 'Single edge', input: '{"n":2,"edges":[[1,2]]}' },
    { label: 'Complete graph, no grouping', input: '{"n":6,"edges":[[1,2],[1,3],[1,4],[1,5],[1,6],[2,3],[2,4],[2,5],[2,6],[3,4],[3,5],[3,6],[4,5],[4,6],[5,6]]}' },
    { label: 'Long run: 8 edges', input: '{"n":6,"edges":[[4,2],[2,6],[6,4],[4,5],[5,3],[2,5],[3,6],[6,5]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
  const tags = Object.fromEntries(Object.entries(step.dist).map(([id, d]) => [id, `level ${d}`]))
  const visited = Object.keys(step.dist).map(Number)
  return <>
    <GraphTraversalView title="Graph (labels 1 to n)" n={run.input.n} edges={run.shifted || run.input.edges.map(([a, b]) => [a - 1, b - 1])}
      labels={Array.from({ length: run.input.n }, (_, i) => String(i + 1))}
      current={step.start} visited={visited} tags={tags} showFrontier={false} />
    <output aria-label="Group state">{step.message}</output>
  </>
}

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxGroups() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Neighbouring nodes must be in adjacent groups, so each connected piece has to be layered like a bipartite graph.</p>
    <p>Starting from every node and counting levels finds the layering with the most groups; a same-level edge means an odd cycle and the answer is -1.</p>
  </>} />
}
