import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GcdGroupsView from './GcdGroupsView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a best product of zero.' },
    { id: 'extend', label: 'Extend', description: 'Extend every group by the next number.' },
    { id: 'short', label: 'Too short', description: 'This group leaves fewer than k numbers.' },
    { id: 'candidate', label: 'Candidate', description: 'Score this group as a subarray.' },
    { id: 'best', label: 'Best', description: 'This candidate beats the best so far.' },
    { id: 'done', label: 'Result', description: 'Report the maximum product.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k, e.g. {"nums":[3,6,9,4,8],"k":2}',
  url: 'https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/',
  complexity: 'O(n log M) time and O(log M) extra space, where M is the largest value, because each right end keeps at most about log M distinct gcds. The visualization caps the array at 10 entries with values up to 60. Numbers are read as positive integers, so the earliest start for a gcd gives the largest sum.',
  question: "Find the best subarray score when a subarray is scored from its sum and the gcd of its values, subject to the length rule.",
  approaches: [
    { name: "Group end positions by gcd", intuition: "For each right end keep the distinct gcd values of subarrays ending there, merged with their sums and lengths.", time: "O(n log V)", space: "O(log V)" },
    { name: "Brute force subarrays", intuition: "Enumerate every subarray and compute its gcd and sum directly.", time: "O(n^2 log V)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"nums":[3,6,9,4,8],"k":2}' },
    { label: 'Single', input: '{"nums":[5],"k":1}' },
    { label: 'Single value', input: '{"nums":[12],"k":1}' },
    { label: 'Equal values', input: '{"nums":[6,6,6],"k":2}' },
    { label: 'Largest value', input: '{"nums":[60,60,1,60,60,60,60,60,60,60],"k":10}' },
    { label: 'Long run: 10 values', input: '{"nums":[27,25,24,10,5,44,36,46,4,35],"k":4}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <GcdGroupsView run={run} step={step} />

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MaximumGcdSumOfASubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Each group is one gcd value with its earliest start, so every right end is scored in a handful of steps instead of trying all starts.</p>
    </>} />
}
