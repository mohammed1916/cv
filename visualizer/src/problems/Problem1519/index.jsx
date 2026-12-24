import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Root the tree at node 0.' },
    { id: 'climb', label: 'Subtree counts', description: 'Combine child letter counts and read the count for this node’s label.' },
    { id: 'done', label: 'Complete', description: 'Report the count for every node.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree with n nodes, n-1 edges and lowercase labels (JSON object)',
  url: 'https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/',
  complexity: 'O(n * 26) time and O(n * 26) space. The visualization caps the tree at 12 nodes.',
  question: "For each node of a tree, count the nodes in its subtree that share its letter.",
  approaches: [
    { name: "DFS with letter counts", intuition: "Combine child count arrays of 26 letters and read the count of this node's letter.", time: "O(n * 26)", space: "O(n * 26)" },
  ],
  examples: [
    { label: 'Path with repeated letters', input: '{"n":6,"edges":[[0,3],[3,1],[1,4],[4,2],[2,5]],"labels":"xyzxyz"}' },
    { label: 'Star', input: '{"n":4,"edges":[[0,1],[0,2],[0,3]],"labels":"aaaa"}' },
    { label: 'Two nodes', input: '{"n":2,"edges":[[0,1]],"labels":"aa"}' },
    { label: 'Same letters', input: '{"n":4,"edges":[[0,1],[1,2],[2,3]],"labels":"zzzz"}' },
    { label: 'Alphabet chain', input: '{"n":12,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11]],"labels":"abcdefghijkl"}' },
    { label: 'Long run: 12 nodes', input: '{"n":12,"edges":[[0,1],[0,2],[1,3],[1,4],[1,5],[0,6],[1,7],[4,8],[3,9],[3,10],[0,11]],"labels":"abcaabbaaaab"}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    if (step.current !== null) roles[step.current] = 'focus'
    return <>
      <RootedTreeDiagram title="Tree, rooted at node 0" root={run.tree} roles={roles} />
      <IndexedSequence label="Same-label count per node" length={run.labels.length}
        valueAt={index => step.answer[index] ?? '-'} active={step.current ?? -1}
        roleAt={index => (step.answer[index] !== null ? 'set' : '')} />
      <output aria-label="Current label">{step.current !== null ? `Node ${step.current} has label ${run.labels[step.current]}` : 'Labels read from the input'}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SameLabelSubtree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each subtree keeps a count of each letter. After combining its children, the count for its own label is the answer for that node.</p>
    <p>Visiting children before parents means each count is complete before it is read.</p>
  </>} />
}
