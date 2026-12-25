import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Find the largest value in the array.' },
    { id: 'extend', label: 'Extend', description: 'Add the right value and count it if it is the maximum.' },
    { id: 'shrink', label: 'Shrink', description: 'Move the left end while at least k maximums remain.' },
    { id: 'count', label: 'Count', description: 'Every start before the left end qualifies for this right end.' },
    { id: 'done', label: 'Complete', description: 'Report the number of qualifying subarrays.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums and k',
  url: 'https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/',
  complexity: 'O(n) time with a sliding window. The visualization caps input at 12 values.',
  question: "Count subarrays where the maximum value appears at least k times.",
  approaches: [
    { name: "Sliding window counting", intuition: "Track the count of the maximum in a window and count all valid subarrays ending at each right end.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Seven values, k of two', input: '{"nums":[1,5,2,5,3,5,1],"k":2}' },
    { label: 'No match', input: '{"nums":[1,4,2,1],"k":3}' },
    { label: 'Single value', input: '{"nums":[3],"k":1}' },
    { label: 'Equal values', input: '{"nums":[5,5,5],"k":3}' },
    { label: 'Upper length', input: '{"nums":[1,2,3,4,5,5,5,5,5,5,5,5],"k":4}' },
    { label: 'Long run: 12 values', input: '{"nums":[5,3,2,5,3,5,2,2,2,1,1,1],"k":2}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.right}
      roleAt={i => (i >= step.left && i <= step.right ? 'window' : (run.input.nums[i] === step.largest ? 'max' : ''))} />
    <output aria-label="Count">{`Maximum ${step.largest} appears ${step.count} times in the window. Total ${step.total}`}</output>
  </>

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

export default function MaxAppearsAtLeastK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Starts that still hold at least k maximums form a prefix of the window's starts, so each end adds the number of such starts in one step.</p>
  </>} />
}
