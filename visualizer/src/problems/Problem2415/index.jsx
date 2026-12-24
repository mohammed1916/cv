import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read the tree in level order.' },
    { id: 'level', label: 'Reverse level', description: 'Reverse the values on one odd depth.' },
    { id: 'done', label: 'Complete', description: 'Report the level order after all odd depths are reversed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with root (level-order array of a perfect tree)',
  url: 'https://leetcode.com/problems/reverse-odd-levels-of-binary-tree/',
  complexity: 'O(n) time and O(n) space for the level-order copy. The visualization caps input at 15 nodes.',
  question: "In a perfect binary tree, reverse the node values on every odd level.",
  approaches: [
    { name: "Level order with reversal", intuition: "Walk the tree level by level, collect the nodes, and reverse the values on odd levels.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: seven node tree', input: '{"root":[9,4,6,1,2,8,3]}' },
    { label: 'Own: three node tree', input: '{"root":[5,0,1]}' },
    { label: 'Four levels', input: '{"root":[0,1,2,0,0,0,0,1,1,1,1,2,2,2,2]}' },
    { label: 'Single node', input: '{"root":[9]}' },
    { label: 'Equal values', input: '{"root":[5,5,5]}' },
    { label: 'Extremes, 15 nodes', input: '{"root":[100,0,100,0,100,0,100,0,100,0,100,0,100,0,100]}' },
    { label: 'Long run: 15 nodes', input: '{"root":[56,57,46,65,99,24,62,14,12,0,48,46,71,9,38]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    for (let i = step.first; i <= step.last; i++) roles[i] = 'active'
    return <>
      <BinaryTreeLane title="Tree (current values)" root={run.root} roles={roles} />
      <output aria-label="Values">{`Level order: ${step.values.join(', ')}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ReverseOddLevels() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each depth of a perfect tree is a contiguous block of the level-order array, so reversing an odd depth means reversing one slice.</p>
  </>} />
}
