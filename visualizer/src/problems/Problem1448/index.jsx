import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Start at the root with no value above it.' },
    { id: 'visit', label: 'Visit', description: 'This node is below the largest value on its path.' },
    { id: 'good', label: 'Good node', description: 'This node is at least as large as every node above it.' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with values in level order, null for missing (JSON)',
  url: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/',
  complexity: 'O(n) time and O(h) space for the recursion.',
  question: "Count the nodes whose value is at least as large as every value on the path from the root.",
  approaches: [
    { name: "Depth-first with path maximum", intuition: "Pass the largest value so far down the recursion.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"values":[3,1,4,3,null,1,5]}' },
    { label: 'Example 2', input: '{"values":[3,3,null,4,2]}' },
    { label: 'Single node', input: '{"values":[0]}' },
    { label: 'Equal values', input: '{"values":[2,2,2]}' },
    { label: 'Extreme values, 15 nodes', input: '{"values":[5,-5,5,-5,5,-5,5,-5,5,-5,5,-5,5,-5,5]}' },
    { label: 'Long run: 15 nodes with gaps', input: '{"values":[0,1,0,0,4,0,-2,2,4,null,-3,0,-5,2,1]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    if (step.node !== null) roles[step.node] = step.phase === 'good' ? 'match' : 'active'
    return <>
      <BinaryTreeLane title="Tree" root={run.root} roles={roles} />
      <output aria-label="Count">{`Good nodes so far: ${step.count}. Largest above: ${step.best === null ? '-' : step.best === -Infinity ? 'none' : step.best}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function GoodNodes() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A node is good when no ancestor on its path is larger, so the largest value above it is enough to decide.</p>
  </>} />
}
