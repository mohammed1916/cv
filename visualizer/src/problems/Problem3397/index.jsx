import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Process the values from smallest to largest.' },
    { id: 'take', label: 'Take', description: 'Give this value a new distinct target.' },
    { id: 'skip', label: 'Skip', description: 'No new distinct target is reachable.' },
    { id: 'done', label: 'Complete', description: 'Report the distinct count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 8 values from 0 to 30) and k (0 to 5) (JSON)',
  url: 'https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/',
  complexity: 'O(n log n) for the sort. The visualization caps input at 8 values.',
  question: "Find the largest number of distinct values an array can hold after each value shifts by at most k.",
  approaches: [
    { name: "Sort and fill greedily", intuition: "Sort the values and assign each the smallest distinct value it can reach.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four values, k two', input: '{"nums":[7,2,11,2],"k":2}' },
    { label: 'Zeros and extremes', input: '{"nums":[0,30,15,0,9],"k":4}' },
    { label: 'Single value, k zero', input: '{"nums":[7],"k":0}' },
    { label: 'Equal values', input: '{"nums":[9,9,9,9,9],"k":2}' },
    { label: 'Extremes alternate', input: '{"nums":[0,30,0,30,0,30,0,30],"k":5}' },
    { label: 'Long run: 8 values', input: '{"nums":[15,5,15,18,26,14,12,20],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Original values" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
      active={step.index} roleAt={i => (step.assigned[i] !== null ? `now ${step.assigned[i]}` : 'pending')} />
    <output aria-label="Distinct count so far">{`Distinct count so far: ${step.count}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DistinctAfterOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each value can move within k of itself by one shared step, so the best target for a value is the smallest free number above the previous target that is still in range.</p>
    <p>Processing values in sorted order makes that greedy choice safe, since earlier values never need a target above a later one's.</p>
  </>} />
}
