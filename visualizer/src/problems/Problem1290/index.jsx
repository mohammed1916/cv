import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import LinkedListLane from '../../components/shared/LinkedListLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The running value starts at 0.' },
    { id: 'bit', label: 'Add bit', description: 'Shift the value left one place and add the node bit.' },
    { id: 'done', label: 'Complete', description: 'Report the integer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with head array of 0 and 1 bits (JSON)',
  url: 'https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Convert a binary number stored in a linked list to its integer value.",
  approaches: [
    { name: "Shift and add", intuition: "Shift the running value left and add each bit as you walk the list.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five bits', input: '{"head":[1,1,0,0,1]}' },
    { label: 'Leading zero', input: '{"head":[0,1,1]}' },
    { label: 'Single one', input: '{"head":[1]}' },
    { label: 'Equal bits', input: '{"head":[1,1,1,1]}' },
    { label: 'Long run: 20 bits', input: '{"head":[1,0,0,1,1,0,1,0,0,0,1,1,1,0,0,1,0,1,1,0]}' },
  ],
}

export default function BinaryListToInteger() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const nodes = run.input.head.map((value, id) => ({ id, value }))
    const roles = {}
    if (step.k >= 0 && step.k < nodes.length) roles[step.k] = 'active'
    return <>
      <LinkedListLane title="Bits, most significant first" nodes={nodes} roles={roles} />
      <output aria-label="Running value">{`Running value: ${step.value}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>Each new bit doubles everything read so far, which is exactly how a binary numeral is read left to right.</p>
  </>} />
}
