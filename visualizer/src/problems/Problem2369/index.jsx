import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'The empty prefix is always a valid partition.' },
    { id: 'position', label: 'Extend prefix', description: 'Check whether a pair or triple ending here extends a valid prefix.' },
    { id: 'done', label: 'Complete', description: 'Report whether the whole array can be partitioned.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums, 2 to 10 values from 1 to 6 (JSON)',
  url: 'https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/',
  complexity: 'O(n) time and O(n) space for n values. The visualization caps input at 10 values.',
  question: "Decide whether an array can be split into valid partitions made of equal pairs or triples of consecutive equal or increasing values.",
  approaches: [
    { name: "Partition DP", intuition: "Track whether each prefix can be validly partitioned using the last two or three values.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: four values', input: '{"nums":[2,6,1,3]}' },
    { label: 'Own: five values', input: '{"nums":[5,5,2,6,1]}' },
    { label: 'Two equal values', input: '{"nums":[3,3]}' },
    { label: 'All distinct values', input: '{"nums":[1,2,3,4,5,6]}' },
    { label: 'Ten sixes', input: '{"nums":[6,6,6,6,6,6,6,6,6,6]}' },
    { label: 'Long run: 10 values', input: '{"nums":[1,1,5,1,4,4,5,2,3,2]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
      active={step.position - 1} roleAt={i => (step.ok[i + 1] ? 'valid prefix' : '')} />
    <output aria-label="Prefix">{step.position === 0 ? 'Empty prefix is valid' : `Prefix of ${step.position}: ${step.ok[step.position] ? 'valid' : 'not valid'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ValidPartitionArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A valid partition uses pieces of exactly two equal values or three values that are all equal or consecutive.</p>
    <p>Each prefix is valid when a piece of length two or three ends at it and the prefix before that piece is valid.</p>
  </>} />
}
