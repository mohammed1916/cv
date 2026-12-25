import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The array is sorted, so the sign boundaries can be searched.' },
    { id: 'negative', label: 'Negatives', description: 'Find where the negative values end.' },
    { id: 'positive', label: 'Positives', description: 'Find where the positive values begin.' },
    { id: 'done', label: 'Complete', description: 'Return the larger of the two counts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: {"nums": [...]} sorted non-decreasing',
  url: 'https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/',
  complexity: 'Two binary searches on a sorted array: O(log n). The visualization caps input at 10 numbers.',
  question: "Return the larger of the count of positive numbers and the count of negative numbers in a sorted array.",
  approaches: [
    { name: "Two binary searches", intuition: "Find the boundary of the negatives and of the positives, then count each side.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[-2,-1,-1,1,2,3]}' },
    { label: 'Example 2', input: '{"nums":[-3,-2,-1,0,0,1,2]}' },
    { label: 'Single zero', input: '{"nums":[0]}' },
    { label: 'Equal counts of each sign', input: '{"nums":[-1,-1,1,1]}' },
    { label: 'Extreme values', input: '{"nums":[-2000,-1999,-1,0,1,2000]}' },
    { label: 'Long run: 10 numbers', input: '{"nums":[-1335,-1066,-335,-215,-90,951,1156,1307,1664,1716]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums (sorted)" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => (run.input.nums[i] < 0 ? 'negative' : run.input.nums[i] > 0 ? 'positive' : 'zero')} />
    <output aria-label="Counts">{`Negatives ${step.negative ?? '-'}; positives ${step.positive ?? '-'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumCountSigns() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Zeros are neither positive nor negative, and in a sorted array the negatives form a prefix while the positives form a suffix.</p>
    <p>Two binary searches find both boundaries, so the answer does not need to scan every value.</p>
  </>} />
}
