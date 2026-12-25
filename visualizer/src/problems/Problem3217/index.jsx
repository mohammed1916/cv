import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import LinkedListLane from '../../components/shared/LinkedListLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'set', label: 'Build set', description: 'Collect the forbidden values into a set.' },
    { id: 'skip', label: 'Delete', description: 'The node value is forbidden, so the node is removed.' },
    { id: 'keep', label: 'Keep', description: 'The node value is allowed, so it stays.' },
    { id: 'done', label: 'Complete', description: 'Report the remaining list.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and head arrays (JSON)',
  url: 'https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/',
  complexity: 'O(m + n) time and O(m) space for m values in nums and n list nodes.',
  question: "Remove from a linked list every node whose value appears in a given array.",
  approaches: [
    { name: "Set membership while walking", intuition: "Store the array values in a set, then skip matching nodes in one pass.", time: "O(m + n)", space: "O(m)" },
  ],
  examples: [
    { label: 'Three nums, five nodes', input: '{"nums":[5,1,9],"head":[7,2,8,4,6]}' },
    { label: 'One num, six nodes', input: '{"nums":[6],"head":[1,6,1,6,1,6]}' },
    { label: 'One node each', input: '{"nums":[1],"head":[1]}' },
    { label: 'Equal values', input: '{"nums":[10,10],"head":[10,10,10]}' },
    { label: 'Largest lists', input: '{"nums":[1,2,3,4,5,6,7,8],"head":[4,6,2,6,10,10,4,3,3,8,7,3]}' },
    { label: 'Long run: 8 and 12 values', input: '{"nums":[7,1,3,6,5,5,8,9],"head":[6,10,3,2,3,2,5,1,2,6,8,10]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const nodes = run.input.head.map((value, id) => ({ id, value }))
    const roles = {}
    nodes.forEach(node => { roles[node.id] = step.removed[node.id] ? 'removed' : 'kept' })
    if (step.i >= 0 && step.i < nodes.length) roles[step.i] = 'active'
    return <>
      <LinkedListLane title="Linked list" nodes={nodes} roles={roles} />
      <output aria-label="Remaining">{`Remaining values: ${step.kept.join(', ') || 'none'}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DeleteNodes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Checking membership in a set takes constant time, so one pass over the list is enough.</p>
    <p>Only the removed nodes change the list, so the kept values keep their original order.</p>
  </>} />
}
