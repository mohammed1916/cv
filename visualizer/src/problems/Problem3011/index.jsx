import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the previous run maximum to zero.' },
    { id: 'group', label: 'Run', description: 'Take the run of neighbours with equal set bit counts.' },
    { id: 'fail', label: 'Blocked', description: 'A run dips below the previous run maximum.' },
    { id: 'done', label: 'Complete', description: 'Every run fits after the previous one.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums: 1 to 20 integers from 1 to 255, e.g. {"nums":[8,4,2,30,15]}',
  url: 'https://leetcode.com/problems/find-if-array-can-be-sorted/',
  complexity: 'O(n log V) time and O(1) extra space, where V is the largest value. The visualization caps the input at 20 values.',
  question: "Decide whether an array can be sorted by swapping adjacent values that have the same number of set bits.",
  approaches: [
    { name: "Segment by set-bit count", intuition: "Group neighbouring values with the same bit count, then check that each segment's maximum is below the next segment's minimum.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[8,4,2,30,15]}' },
    { label: 'Example 2', input: '{"nums":[3,16,8,4,2]}' },
    { label: "Single value", input: '{"nums":[1]}' },
    { label: "Largest values", input: '{"nums":[255,255]}' },
    { label: "Powers of two", input: '{"nums":[128,64,32,16,8,4,2,1]}' },
    { label: "Long run: 20 values", input: '{"nums":[184,55,209,120,49,30,102,143,185,196,217,127,67,184,190,223,101,221,67,31]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.start < run.input.nums.length ? step.start : -1}
      roleAt={i => (i >= step.start && i <= step.end ? 'run' : '')} />
    <output aria-label="Run summary">{`Previous run maximum: ${step.previousMax}${step.low === null ? '' : `, this run ${step.low} to ${step.high}`}`}</output>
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

export default function FindIfArrayCanBeSorted() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Neighbours with equal set bit counts can be swapped freely, so each such run can be sorted internally.</p>
    <p>The whole array is sortable when each run's smallest value is at least the largest value of the run before it.</p>
  </>} />
}
