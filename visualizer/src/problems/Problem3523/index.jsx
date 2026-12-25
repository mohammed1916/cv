import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty stack of segment maxima.' },
    { id: 'read', label: 'Read', description: 'Take the next value.' },
    { id: 'merge', label: 'Merge', description: 'Join the value to a larger segment on the stack.' },
    { id: 'push', label: 'Push', description: 'Start a new segment or record the merged maximum.' },
    { id: 'done', label: 'Complete', description: 'Report the number of segments.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums, for example {"nums":[4,2,5,3,5]}',
  url: 'https://leetcode.com/problems/make-array-non-decreasing/',
  complexity: 'O(n) time and O(n) space. The visualization caps the array at 12 values.',
  question: "Merge adjacent values in an array so that the result is non-decreasing with the fewest merges.",
  approaches: [
    { name: "Monotonic stack", intuition: "Keep a stack of merged values and merge while the top is larger than the next.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,2,5,3,5]}' },
    { label: 'Example 2', input: '{"nums":[1,2,3]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7]}' },
    { label: 'Largest values', input: '{"nums":[200000,1,200000,1,200000,1]}' },
    { label: 'Long run: 12 values', input: '{"nums":[58734,1810,19033,68925,195174,195014,177546,174022,55272,96121,104229,54084]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} />
    <output aria-label="Stack">{`Segment maxima: [${step.stack.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NonDecreasingSegments() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each operation turns a segment into its maximum, so the final array is a partition into segments whose maxima must not decrease.</p>
    <p>A stack holds the maxima of the segments built so far. A new value that is smaller than the top must join the top segment, which makes the top the maximum of the merged segment.</p>
  </>} />
}
