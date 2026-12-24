import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Root the tree at node 0 and process children before parents.' },
    { id: 'climb', label: 'Pass up', description: 'A subtree that is not divisible by k passes its total to its parent.' },
    { id: 'cut', label: 'Cut', description: 'A subtree divisible by k becomes a component; its edge above is cut.' },
    { id: 'done', label: 'Complete', description: 'Report the number of components.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree with n nodes, edges, node values, and k (JSON object)',
  url: 'https://leetcode.com/problems/maximum-number-of-k-divisible-components/',
  complexity: 'O(n) time and O(n) space. The visualization caps the tree at 12 nodes.',
  question: "Cut a tree into the most components whose value sums are all divisible by k.",
  approaches: [
    { name: "Bottom-up subtree sums", intuition: "Cut an edge exactly when a subtree sum is divisible by k, counting the cuts as components.", time: "O(n)", space: "O(n)" },
    { name: "Try cutting each edge", intuition: "Check each edge removal and count the resulting components.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Path', input: '{"n":3,"edges":[[0,1],[1,2]],"values":[1,2,3],"k":3}' },
    { label: 'Star', input: '{"n":4,"edges":[[0,1],[0,2],[0,3]],"values":[3,3,3,3],"k":3}' },
    { label: "Two nodes, zero values", input: "{\"n\":2,\"edges\":[[0,1]],\"values\":[0,0],\"k\":1}" },
    { label: "Path with equal values", input: "{\"n\":3,\"edges\":[[0,1],[1,2]],\"values\":[2,2,2],\"k\":3}" },
    { label: "Largest values, n = 12", input: "{\"n\":12,\"edges\":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11]],\"values\":[50,50,50,50,50,50,50,50,50,50,50,50],\"k\":10}" },
    { label: "Long run: random tree on 12 nodes", input: "{\"n\":12,\"edges\":[[1,0],[2,1],[3,2],[4,0],[5,2],[6,5],[7,6],[8,3],[9,2],[10,9],[11,3]],\"values\":[16,37,14,46,22,2,13,39,25,27,43,25],\"k\":3}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => {
    const roles = {}
    step.cuts.forEach(id => { roles[id] = 'best' })
    if (step.current !== null) roles[step.current] = 'focus'
    return <>
      <RootedTreeDiagram title="Tree, rooted at node 0" root={run.tree} roles={roles} />
      <IndexedSequence label="Subtree total per node" length={step.total.length}
        valueAt={index => step.total[index]} active={step.current ?? -1}
        roleAt={index => (step.cuts.includes(index) ? 'cut' : '')} />
      <output aria-label="Components">{`Components so far: ${step.count}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumKDivisibleComponents() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Each component must sum to a multiple of k. Processing children first lets every subtree decide locally whether its total can be cut away.</p>
    <p>A subtree whose total is divisible by k is cut off, so it contributes nothing to its parent; otherwise its total is carried upward.</p>
  </>} />
}
