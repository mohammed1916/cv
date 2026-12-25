import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2016',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer array (JSON)',
  url: 'https://leetcode.com/problems/maximum-difference-between-increasing-elements/',
  complexity: 'O(n) time and O(1) extra space: one running minimum.',
  question: "Find the largest difference between two values where the later value is larger than the earlier one.",
  approaches: [
    { name: "Track prefix minimum", intuition: "Scan once while keeping the smallest value so far, and record each increasing difference.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Late rise', input: '[6,2,9,4]' },
    { label: 'Steady fall', input: '[8,6,4,2]' },
    { label: 'Dip and climb', input: '[3,1,7,2,8]' },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { nums, l, r, minValue, best } = step.snapshot
    return <>
      <IndexedSequence label="Values in order" length={nums.length} valueAt={i => nums[i]} active={r}
        roleAt={i => (i === l ? 'l (smallest so far)' : '') + (i === r && i !== l ? 'r (current)' : '')} />
      <p>Smallest earlier value <strong>{minValue}</strong> at l = {l}; current r = {r}. Best difference: <strong>{best}</strong>.</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function MaximumDifferenceIncreasing() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>The larger value must come later, so the best partner for each value is the smallest value before it. Tracking that minimum while scanning gives every candidate.</p>}
    />
  )
}
