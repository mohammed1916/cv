import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty count.' },
    { id: 'walk', label: 'Walk', description: 'Start a walk from one node.' },
    { id: 'pair', label: 'Count pair', description: 'The path has exactly one prime label.' },
    { id: 'skip', label: 'Skip', description: 'The path has zero or several primes.' },
    { id: 'done', label: 'Result', description: 'Report the number of valid pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (1 to 10) and edges (tree, labels 1 to n)',
  url: 'https://leetcode.com/problems/count-valid-paths-in-a-tree/',
  complexity: 'O(n^2) time in this walk-per-node version. The visualization caps n at 10.',
  question: "In a tree, count the pairs of nodes whose path contains exactly one node with a prime label.",
  approaches: [
    { name: "Walk from each node counting primes", intuition: "From each start, walk outward while tracking how many prime-labeled nodes are on the path.", time: "O(n^2)", space: "O(n)" },
    { name: "Prime-aware component sizes", intuition: "Remove prime nodes; the non-prime components then give the count of valid pairs.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"n":6,"edges":[[2,1],[2,3],[2,4],[4,5],[4,6]]}' },
    { label: 'Path', input: '{"n":3,"edges":[[1,2],[2,3]]}' },
    { label: "Single node, no edges", input: "{\"n\":1,\"edges\":[]}" },
    { label: "Two nodes, one edge", input: "{\"n\":2,\"edges\":[[1,2]]}" },
    { label: "Star with equal branches", input: "{\"n\":4,\"edges\":[[1,2],[1,3],[1,4]]}" },
    { label: "Longest path, n = 10", input: "{\"n\":10,\"edges\":[[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10]]}" },
    { label: "Long run: random tree on 10 nodes", input: "{\"n\":10,\"edges\":[[2,1],[3,1],[4,3],[5,4],[6,1],[7,2],[8,1],[9,3],[10,9]]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => {
    const edges = run.input.edges.map(([a, b]) => [a - 1, b - 1])
    const labels = Array.from({ length: run.input.n }, (_, i) => String(i + 1))
    return <>
      <GraphTraversalView title="Tree (labels 1 to n)" n={run.input.n} edges={edges} labels={labels}
        current={step.u > 0 ? step.u - 1 : null} visited={step.reached.map(v => v - 1)} />
      <output aria-label="Count">{`Walk from ${step.u > 0 ? step.u : '-'}, reached ${step.v > 0 ? step.v : '-'} with ${step.primes} prime${step.primes === 1 ? '' : 's'}. Valid pairs: ${step.count}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function CountValidPathsInATree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>A pair (u, v) with u less than v is valid when its path holds exactly one node whose label is prime.</p>
    <p>Walking outward from each start node carries the prime count along the path, so every pair is checked once.</p>
  </>} />
}
