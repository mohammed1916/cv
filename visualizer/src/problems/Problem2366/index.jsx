import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Last value', description: 'The last value is the first bound.' },
    { id: 'split', label: 'Split', description: 'The value is too large for the bound, so split it into parts.' },
    { id: 'keep', label: 'Keep', description: 'The value already fits under the bound.' },
    { id: 'done', label: 'Complete', description: 'Report the number of operations.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums: 1 to 12 positive integers up to 50',
  url: 'https://leetcode.com/problems/minimum-replacements-to-sort-the-array/',
  complexity: 'O(n) time for n values. The visualization caps values at 12.',
  question: "Find the fewest operations that make an array non-decreasing, where an operation splits one value into parts.",
  approaches: [
    { name: "Right to left with minimal splits", intuition: "Walk from right to left, splitting each value into the fewest parts that fit the next value.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: five values', input: '{"nums":[7,2,8,2,5]}' },
    { label: 'Sorted', input: '{"nums":[1,2,3,4,5]}' },
    { label: 'Single value', input: '{"nums":[42]}' },
    { label: 'Repeated values', input: '{"nums":[7,3,7,3,7]}' },
    { label: 'Extreme values', input: '{"nums":[50,1,50,1,25,25,50,1,50,1,50,50]}' },
    { label: 'Long run: 12 values', input: '{"nums":[32,27,27,34,31,12,10,39,46,42,16,18]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} />
    <output aria-label="Bound">{`Bound for the value on the left: ${step.prev}; operations so far: ${step.ops}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MinimumReplacements() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each value must be split into parts that do not exceed the smallest part of the value to its right, so scanning from the right keeps the bound as loose as possible.</p>
    <p>Splitting into the fewest parts keeps the smallest part as large as possible, which gives the next value on the left the loosest bound.</p>
  </>} />
}
