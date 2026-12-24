import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2470',
  phases: [
    { id: 'grow', label: 'Extend', description: 'Extend the subarray to the right and update its LCM.' },
    { id: 'hit', label: 'Match', description: 'The LCM equals k, so this subarray counts.' },
    { id: 'stop', label: 'Stop', description: 'A value that does not divide k makes every longer subarray wrong.' },
    { id: 'done', label: 'Result', description: 'Return the total count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [4, 2, 4], "k": 4}',
  url: 'https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/',
  complexity: 'O(n^2 log V) time and O(1) extra space. A value that does not divide k ends the inner loop.',
  question: "Count contiguous subarrays whose least common multiple equals k.",
  approaches: [
    { name: "Extend from each start", intuition: "From each start, extend the subarray and stop once a value fails to divide k.", time: "O(n^2 log V)", space: "O(1)" },
  ],
  examples: [
    { label: 'Single value', input: '{"nums":[5],"k":5}' },
    { label: 'Unit values', input: '{"nums":[1,1,1],"k":1}' },
    { label: 'Target singleton', input: '{"nums":[4,2,4],"k":4}' },
    { label: 'Build up', input: '{"nums":[12,3,4],"k":12}' },
    { label: 'Blocked value', input: '{"nums":[3,5,3],"k":3}' },
    { label: 'No match', input: '{"nums":[2,2],"k":3}' },
    { label: 'Longer run: 8 values', input: '{"nums":[2,4,8,1,4,2,4,2],"k":8}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const nums = run.input.nums
    return <>
      <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={step.r}
        roleAt={i => (step.l >= 0 && i === step.l ? 'l' : i === step.r ? 'r' : step.l >= 0 && i >= step.l && i <= step.r ? 'window' : '')} />
      <output aria-label="LCM">{step.l >= 0 ? `LCM ${step.lcm}, target ${run.input.k}` : `count ${step.count}`}</output>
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

export default function LcmSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>If a value does not divide k, no subarray containing it can have LCM k, since the LCM would then be a multiple of that value and cannot equal k.</p>
    <p>Otherwise every LCM along the way divides k, so grow the subarray and compare its LCM with k.</p>
  </>} />
}
