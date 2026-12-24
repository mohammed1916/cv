import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No pairs counted yet.' },
    { id: 'leaf', label: 'Leaf', description: 'A leaf reports one leaf at depth zero.' },
    { id: 'merge', label: 'Merge', description: 'Pair leaves from the left and right subtrees whose depths sum to at most the limit.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a level-order tree and distance, for example {"tree":[1,2,3],"distance":3}',
  url: 'https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/',
  complexity: 'O(n * d^2) time, where d is the distance limit. The visualization caps input at 15 nodes.',
  question: "Count pairs of leaves whose distance in the tree is at most a limit.",
  approaches: [
    { name: "Post-order depth counts", intuition: "Each subtree returns counts of leaves at each depth; pair depths from the left and right sides.", time: "O(n * d^2)", space: "O(n * d)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"tree":[1,2,3,null,4],"distance":3}' },
    { label: 'Example 2', input: '{"tree":[1,2,3,4,5,6,7],"distance":3}' },
    { label: 'Single node', input: '{"tree":[5],"distance":1}' },
    { label: 'Equal values', input: '{"tree":[7,7,7],"distance":2}' },
    { label: 'Distance too long for tree', input: '{"tree":[1,2],"distance":10}' },
    { label: 'Largest: 15 nodes, distance 10', input: '{"tree":[99,1,99,1,99,1,99,null,1,99,null,1,99,1,99],"distance":10}' },
    { label: 'Long run: 15 nodes', input: '{"tree":[37,17,15,null,14,null,26,65,null,92,9,98,7,null,71],"distance":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    Object.keys(step.marks).forEach(id => { roles[id] = step.marks[id] === 'leaf' ? 'visited' : 'match' })
    if (step.node !== null) roles[step.node] = 'active'
    return <>
      <BinaryTreeLane title="Tree" root={run.root} roles={roles} tags={step.marks} />
      <output aria-label="Pairs">{`Good pairs so far: ${step.pairs}`}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GoodLeafPairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each subtree reports how many leaves lie at each depth below it. Two leaves meet at their lowest common ancestor, so their distance is the sum of their depths measured from that node.</p>
    <p>Counting pairs at each meeting point, and never twice, gives the answer in one pass.</p>
  </>} />
}
