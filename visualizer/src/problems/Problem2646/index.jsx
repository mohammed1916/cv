import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'root', label: 'Root', description: 'Root the tree and record its order.' },
    { id: 'trip', label: 'Trip', description: 'Count the nodes a trip uses.' },
    { id: 'dp', label: 'Tree DP', description: 'Compare keeping and halving each node, children first.' },
    { id: 'done', label: 'Result', description: 'Report the minimum total price.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, edges, price (even, 2 to 20) and trips [s,t]',
  url: 'https://leetcode.com/problems/minimize-the-total-price-of-the-trips/',
  complexity: 'O(n * trips) time for path counting plus O(n) tree DP. The visualization caps n at 8.',
  question: "Given a tree and trips between node pairs, choose a price for each node so the total cost of all trips is minimized, with halving on some nodes.",
  approaches: [
    { name: "Path counting then tree DP", intuition: "Count how often each node is used by the trips, then run a tree dynamic program deciding which nodes to halve.", time: "O(n * trips)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five-node tree, two trips', input: '{"n":5,"edges":[[0,1],[1,2],[1,3],[3,4]],"price":[4,8,2,16,6],"trips":[[4,0],[2,4]]}' },
    { label: 'Pair', input: '{"n":2,"edges":[[0,1]],"price":[2,4],"trips":[[0,1]]}' },
    { label: 'Trip from a node to itself', input: '{"n":3,"edges":[[0,1],[1,2]],"price":[4,4,4],"trips":[[1,1]]}' },
    { label: 'Equal prices on a star', input: '{"n":4,"edges":[[0,1],[0,2],[0,3]],"price":[6,6,6,6],"trips":[[1,2],[2,3]]}' },
    { label: 'Largest tree: 8 nodes, prices 20', input: '{"n":8,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]],"price":[20,20,20,20,20,20,20,20],"trips":[[0,7],[7,0],[3,4],[2,6]]}' },
    { label: 'Long run: 8 nodes, mixed prices', input: '{"n":8,"edges":[[1,0],[2,1],[3,1],[4,2],[5,3],[6,4],[7,0]],"price":[14,4,10,8,16,2,6,10],"trips":[[7,5],[6,3],[4,0],[2,7]]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const roles = {}
    if (step.node >= 0) roles[step.node] = 'focus'
    step.path.forEach(v => { roles[v] = 'target' })
    return <>
      <RootedTreeDiagram root={run.root} roles={roles} title="Tree rooted at 0" />
      <output aria-label="Tree DP">{step.keep === null ? `Trip path: ${step.path.join(' ') || '(none)'}` : `Node ${step.node}: keep ${step.keep}, halve ${step.halve}`}</output>
    </>
  }

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimizeTripPrice() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each node’s total use is the number of trips passing through it. Halving a node saves half of that cost on every trip.</p>
    <p>Because halved nodes cannot be adjacent, the tree DP keeps two values per node: the best cost when it is kept, and the best cost when it is halved.</p>
  </>} />
}
