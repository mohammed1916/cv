import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2334',
  phases: [
    { id: 'bounds', label: 'Bounds', description: 'For each element, find the nearest smaller value on each side with a stack.' },
    { id: 'check', label: 'Check', description: 'The span where this element is the smallest gives a subarray length.' },
    { id: 'done', label: 'Result', description: 'Return a length whose window passes, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [6, 2, 6, 6], "threshold": 10}',
  url: 'https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/',
  complexity: 'O(n) time and O(n) space with the monotonic stack. Each element is pushed and popped once.',
  question: "Find a subarray where every element is larger than a threshold divided by the subarray length.",
  approaches: [
    { name: "Monotonic stack", intuition: "For each element, find the nearest smaller values on each side using a monotonic stack, and test the widest window it could span.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Plateau with slack', input: '{"nums":[4,4,4,4],"threshold":15}' },
    { label: 'Narrowed span', input: '{"nums":[6,2,6,6],"threshold":10}' },
    { label: 'Single peak', input: '{"nums":[1,9,1],"threshold":8}' },
    { label: 'Strict equality fails', input: '{"nums":[2,2],"threshold":4}' },
    { label: 'No window', input: '{"nums":[1,2,1],"threshold":10}' },
    { label: 'Mixed run', input: '{"nums":[7,3,5,5,2,6],"threshold":9}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const nums = run.input.nums
    return <>
      <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={step.i}
        roleAt={i => (step.l >= 0 && i === step.l ? 'l' : step.r >= 0 && i === step.r ? 'r' : step.l >= 0 && i > step.l - 1 && i <= step.r ? 'window' : '')} />
      <output aria-label="Span">{step.l >= 0 ? `span ${step.l}..${step.r}, length ${step.r - step.l + 1}` : 'no span'}</output>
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

export default function VaryingThreshold() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A subarray of length k works when every element in it exceeds threshold / k. Take the smallest element of the subarray: its condition implies the others.</p>
    <p>For each element, its widest stretch where it stays the smallest is found with a stack. If element times that stretch length exceeds the threshold, the stretch length is the answer.</p>
  </>} />
}
