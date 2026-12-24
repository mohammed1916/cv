import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prefix sums are ready.' },
    { id: 'scan', label: 'Left end', description: 'Find the valid range of middle ends for this left end.' },
    { id: 'done', label: 'Complete', description: 'Report the count modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON)',
  url: 'https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/',
  complexity: 'O(n log n) time and O(n) space for the prefix sums.',
  question: "Count the ways to split an array into three non-empty parts whose sums are nondecreasing.",
  approaches: [
    { name: "Prefix sums and binary search", intuition: "For each left cut, binary search the range of valid right cuts using prefix sums.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,1,1]}' },
    { label: 'Example 2', input: '{"nums":[1,2,2,2,5,0]}' },
  { label: 'Three equal digits', input: '{"nums":[0,0,0]}' },
  { label: 'Increasing digits', input: '{"nums":[1,2,3,4]}' },
  { label: 'Largest digits', input: '{"nums":[9,9,9,9,9,9]}' },
  { label: 'Long run: 30 digits', input: '{"nums":[8,5,0,0,3,7,2,0,4,9,5,1,0,3,9,4,9,3,5,8,6,1,8,0,9,6,0,8,9,9]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const prefix = [0]
    run.nums.forEach(v => prefix.push(prefix[prefix.length - 1] + v))
    // i is the left end; lo and hi are the first and last middle ends that satisfy both bounds.
    const roleAt = index => {
      if (step.i < 0) return ''
      if (index === step.i) return 'left end'
      if (step.lo !== null && index === step.lo) return 'l'
      if (step.hi !== null && index === step.hi) return 'r'
      return step.lo !== null && index > step.lo && index < step.hi ? 'middle end' : ''
    }
    return <>
      <IndexedSequence label="Prefix sums (index = number of values taken)" length={prefix.length} valueAt={index => prefix[index]} active={step.i} roleAt={roleAt} />
      <output aria-label="Split count">{`Count so far: ${step.count}${step.i >= 0 ? ` · left part ends at ${step.i}` : ''}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ThreeSplits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>With prefix sums, the three sums are determined by two cut points, and the order condition becomes a range of valid middle cuts for each left cut.</p>
    <p>Because the numbers are non-negative, both boundaries of that range are found by binary search over the prefix sums.</p>
  </>} />
}
