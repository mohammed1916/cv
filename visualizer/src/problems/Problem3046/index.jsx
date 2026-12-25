import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how often each value appears.' },
    { id: 'ok', label: 'Fits', description: 'This value can put one copy in each half.' },
    { id: 'fail', label: 'Too many', description: 'This value cannot fit in two distinct halves.' },
    { id: 'done', label: 'Complete', description: 'Report whether the split exists.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Even-length array of integers 1 to 6 as JSON',
  url: 'https://leetcode.com/problems/split-the-array/',
  complexity: 'O(n) time and O(n) space.',
  question: "Decide whether an array can be split into two parts that each have distinct values.",
  approaches: [
    { name: "Count occurrences", intuition: "The split is possible exactly when no value appears more than twice.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Distinct values in order', input: '[4,1,6,2,5,3]' },
    { label: 'Mixed pairs, eight values', input: '[1,6,6,1,4,4,2,2]' },
    { label: 'Two values', input: '[1,1]' },
    { label: 'Equal values', input: '[2,2,2,2]' },
    { label: 'Extreme values', input: '[6,6,1,1,6,6,1,1,6,6,1,1]' },
    { label: 'Long run: 12 values', input: '[6,5,4,3,4,1,2,5,2,5,4,1]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.length} valueAt={i => run.input[i]} roleAt={i => (step.value !== null && run.input[i] === step.value ? (step.phase === 'fail' ? 'mismatch' : 'counted') : '')} />
    <output aria-label="Current value">{step.value === null ? `Length ${run.input.length}: each half needs ${run.input.length / 2} distinct values` : `${step.value} appears ${step.count} times`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SplitTheArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each half must hold distinct values, so any value can contribute at most one copy to each half.</p>
    <p>A value with three or more copies cannot be split that way, and two copies always can, so one count check decides the answer.</p>
  </>} />
}
