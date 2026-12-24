import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2487',
  phases: [
    { id: 'scan', label: 'Scan', description: 'Walk the list left to right; a larger value removes the smaller values before it.' },
    { id: 'done', label: 'Result', description: 'The kept nodes, in order, form the new list.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"values": [4, 9, 1, 7, 2]}',
  url: 'https://leetcode.com/problems/remove-nodes-from-linked-list/',
  complexity: 'O(n) time and O(n) space for the kept stack. Each node is pushed and popped once.',
  question: "Remove every node that has a strictly greater value somewhere after it in a linked list.",
  approaches: [
    { name: "Monotonic stack", intuition: "Keep a stack of values that are not beaten by any later value, so the survivors are the stack contents.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"values":[4,9,1,7,2]}' },
    { label: 'Equal', input: '{"values":[3,3,3]}' },
    { label: 'Single node', input: '{"values":[5]}' },
    { label: 'Repeated values', input: '{"values":[6,2,6,2,6]}' },
    { label: 'Largest values', input: '{"values":[20,1,20,1,20,1,20,1,20,1,20,1]}' },
    { label: 'Long run: 12 nodes', input: '{"values":[11,17,11,8,6,14,16,18,17,14,18,12]}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const values = run.input.values
      return <>
        <IndexedSequence label="list (head first)" length={values.length} valueAt={i => values[i]} active={step.i}
          roleAt={i => (i === step.i ? 'current' : i < step.i + 1 && !step.kept.includes(values[i]) ? 'removed' : '')} />
        <p aria-label="Kept nodes">{`kept so far: ${step.kept.join(' -> ') || 'none'}`}</p>
        <p role="status">{step.message}</p>
      </>
    }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function RemoveNodes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>A node must go when a larger value appears somewhere to its right. Walking from the head, a new value removes the smaller kept values before it, because each of them now has a larger value to its right.</p>
      <p>A kept node has no larger value after it, so the stack left at the end is exactly the new list in its original order.</p>
    </>}
  />
}
