import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'build', label: 'Edges', description: 'Record each edge in both directions with its reversal cost.' },
    { id: 'root', label: 'Root 0', description: 'Count the edges that must be reversed for node 0 to reach everything.' },
    { id: 'reroot', label: 'Move start', description: 'Move the start across one edge and adjust the count by one step.' },
    { id: 'done', label: 'Complete', description: 'Report the answer for every starting node.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree with n nodes and n-1 directed edges (JSON object)',
  url: 'https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/',
  complexity: 'O(n) time and O(n) space. The visualization caps the tree at 12 nodes.',
  question: "For each node in a tree with directed edges, find the fewest edge reversals needed to reach every other node from it.",
  approaches: [
    { name: "Rerooting dynamic programming", intuition: "Count reversals for the root, then update each child's answer by adding or subtracting one for the edge between them.", time: "O(n)", space: "O(n)" },
    { name: "Search from each node", intuition: "Run a traversal from every node counting reversed edges.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two nodes', input: '{"n":2,"edges":[[0,1]]}' },
    { label: 'Star', input: '{"n":4,"edges":[[2,0],[2,1],[1,3]]}' },
    { label: "Chain of three", input: "{\"n\":3,\"edges\":[[0,1],[1,2]]}" },
    { label: "Reversed directions", input: "{\"n\":3,\"edges\":[[1,0],[2,1]]}" },
    { label: "Chain of twelve, alternating", input: "{\"n\":12,\"edges\":[[1,0],[1,2],[3,2],[3,4],[5,4],[5,6],[7,6],[7,8],[9,8],[9,10],[11,10]]}" },
    { label: "Long run: 12 seeded nodes", input: "{\"n\":12,\"edges\":[[0,1],[2,0],[2,3],[4,2],[2,5],[6,2],[0,7],[8,2],[4,9],[10,2],[9,11]]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => {
    const roles = {}
    if (step.current !== null) roles[step.current] = 'focus'
    return <>
      <RootedTreeDiagram title="Directed tree, rooted at node 0" root={run.tree} roles={roles} />
      <IndexedSequence label="Answer per starting node" length={run.result.length}
        valueAt={index => step.answer[index] ?? '-'} active={step.current ?? -1}
        roleAt={index => (step.answer[index] !== null ? 'set' : '')} />
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumEdgeReversals() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Rooting the tree at node 0 gives the count directly: every edge that points toward the root must be reversed.</p>
    <p>Moving the start across an edge flips that edge's direction, so the count changes by exactly one step, which avoids recounting the tree for each node.</p>
  </>} />
}
