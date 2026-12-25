import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'The root has no cousins, so its value becomes zero.' },
    { id: 'level', label: 'Level total', description: 'Add up every value on this level.' },
    { id: 'node', label: 'Node', description: 'Subtract this node’s sibling group from the level total.' },
    { id: 'done', label: 'Complete', description: 'Return the replaced values in array layout.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with root as a level-order array (JSON)',
  url: 'https://leetcode.com/problems/cousins-in-binary-tree-ii/',
  complexity: 'O(n) time and O(n) space for n nodes. The visualization caps the tree at 15 entries.',
  question: "Given a binary tree, replace each node value with the sum of values at its cousins, meaning nodes on the same level with a different parent.",
  approaches: [
    { name: "Level sums then sibling subtraction", intuition: "Sum each level, then set each child value to its level sum minus its sibling pair total.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"root":[5,4,9,1,10,null,7]}' },
    { label: 'Example 2', input: '{"root":[3,1,2]}' },
    { label: 'Single node', input: '{"root":[7]}' },
    { label: 'Equal values across levels', input: '{"root":[2,2,2,2,2,2,2]}' },
    { label: 'Largest values with gaps', input: '{"root":[100,1,100,null,100,null,100]}' },
    { label: 'Long run: 15 entries', input: '{"root":[50,23,71,null,64,88,9,30,null,46,12,null,null,77,3]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const roles = {}
    const tags = {}
    for (const id of step.ids) roles[id] = 'active'
    for (const [id, value] of Object.entries(step.updated)) tags[id] = `→ ${value}`
    return <>
      <BinaryTreeLane title="Tree (original values)" root={run.root} roles={roles} tags={tags} />
      <output aria-label="Level total">{step.total === null ? 'Waiting for the next level' : `Level total ${step.total}${step.group !== null ? `, sibling group ${step.group}` : ''}`}</output>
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

export default function CousinsSums() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Cousins are nodes at the same depth with a different parent, so the new value is the level total minus the node’s own sibling group.</p>
    <p>The root has no cousins, which makes its replacement zero.</p>
  </>} />
}
