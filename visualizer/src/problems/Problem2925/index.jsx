import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'order', label: 'Root', description: 'Root the tree at node 0 and handle children before parents.' },
    { id: 'leaf', label: 'Leaf', description: 'A leaf must keep its own value.' },
    { id: 'choose', label: 'Choose', description: 'Keep this node, or keep the cheaper cover of its children.' },
    { id: 'done', label: 'Complete', description: 'Subtract the kept value from the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree edges and node values 1 to 20 (JSON object)',
  url: 'https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/',
  complexity: 'O(n) time and O(n) space. The visualization caps the tree at 10 nodes.',
  question: "Given a rooted tree with node values, choose values to zero so that every root-to-leaf path keeps a positive value and the remaining sum is maximised.",
  approaches: [
    { name: "Bottom-up tree DP", intuition: "Process children before parents and decide, per subtree, whether to keep or zero each node while every path keeps one positive value.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Star', input: '{"edges":[[0,1],[0,2]],"values":[5,1,1]}' },
    { label: 'Path', input: '{"edges":[[0,1],[1,2]],"values":[1,1,1]}' },
    { label: 'Two nodes', input: '{"edges":[[0,1]],"values":[7,3]}' },
    { label: 'Equal values', input: '{"edges":[[0,1],[0,2]],"values":[2,2,2]}' },
    { label: 'Largest values on a path', input: '{"edges":[[0,1],[1,2],[2,3]],"values":[20,20,20,20]}' },
    { label: 'Long run: 10 nodes', input: '{"edges":[[0,1],[1,2],[0,3],[2,4],[0,5],[0,6],[6,7],[6,8],[2,9]],"values":[10,20,8,17,18,5,5,9,7,3]}' },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => {
    const roles = {}
    if (step.current !== null) roles[step.current] = 'focus'
    return <>
      <RootedTreeDiagram title="Tree, rooted at node 0" root={run.tree} roles={roles} />
      <IndexedSequence label="Best kept value per node" length={run.values.length}
        valueAt={index => step.best[index] ?? '-'} active={step.current ?? -1}
        roleAt={index => (step.best[index] !== null ? 'set' : '')} />
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumScoreAfterOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Every leaf path must keep some positive value. Keeping a node covers every path through it, so the choice is either keep this node, or cover each child subtree separately.</p>
    <p>The score is the total of all values minus the smallest total that must be kept.</p>
  </>} />
}
