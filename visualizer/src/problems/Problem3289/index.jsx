import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty set', description: 'Start with no values remembered.' },
    { id: 'scan', label: 'New value', description: 'This value has not been seen, so remember it.' },
    { id: 'repeat', label: 'Repeated value', description: 'This value was seen before, so it is a sneaky number.' },
    { id: 'sort', label: 'Sort', description: 'Put the two duplicates in ascending order.' },
    { id: 'done', label: 'Complete', description: 'Report the duplicates.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'List as JSON: {"nums": [...]}',
  url: 'https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/',
  complexity: 'O(n) time and O(n) space for the set. The visualization caps the list at 30 entries.',
  question: "Find the two values that appear exactly twice in a list that otherwise holds each value from 0 to n minus 3.",
  approaches: [
    { name: "Hash set of seen values", intuition: "Scan the list and record values seen twice, using a set for constant-time membership.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[0,1,1,0]}' },
    { label: 'Example 2', input: '{"nums":[0,3,2,1,3,2]}' },
    { label: 'Smallest length', input: '{"nums":[0,0,1,1]}' },
    { label: 'Two repeats among four values', input: '{"nums":[0,2,1,0,2,3]}' },
    { label: 'Long run: 30 values, generated order', input: '{"nums":[5,21,13,7,18,20,26,9,17,19,27,23,15,6,3,0,12,14,22,16,5,11,11,8,25,4,1,24,2,10]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (step.duplicates.includes(run.input.nums[i]) ? 'repeat' : '')} />
    <output aria-label="Duplicates found">{`Duplicates found: ${step.duplicates.length ? step.duplicates.join(', ') : 'none yet'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SneakyNumbers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each value in the list is either new or a repeat. Only the two repeated values are reported, and remembering the values seen so far is enough to tell them apart.</p>
    <p>The statement guarantees the list holds 0 to n-1 with exactly two values appearing twice, so a set finds them in one pass.</p>
  </>} />
}
