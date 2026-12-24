import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin the first group at the smallest value.' },
    { id: 'join', label: 'Join', description: 'The value is within k of the group start.' },
    { id: 'open', label: 'New group', description: 'The value is too far above the group start.' },
    { id: 'done', label: 'Complete', description: 'Report the number of groups.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (1 to 12 values from 0 to 100) and k (0 to 100)',
  url: 'https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/',
  complexity: 'O(n log n) time for n values. The visualization caps values at 12.',
  question: "Split a list into the fewest groups so that the values in each group differ by at most a given k.",
  approaches: [
    { name: "Sort and greedy grouping", intuition: "Sort the values and start a new group whenever the next value is more than k above the first value of the current group.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six values, k 5', input: '{"nums":[8,3,14,1,9,6],"k":5}' },
    { label: 'Equal values', input: '{"nums":[2,2,4,5],"k":0}' },
    { label: 'Single value', input: '{"nums":[5],"k":0}' },
    { label: 'Largest k, mixed values', input: '{"nums":[0,100,50],"k":100}' },
    { label: 'Equal values, nonzero k', input: '{"nums":[7,7,7,7],"k":7}' },
    { label: 'Long run: 12 values', input: '{"nums":[40,95,5,77,52,23,5,48,86,79,73,39],"k":50}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Sorted values" length={[...run.input.nums].sort((a, b) => a - b).length} valueAt={index => [...run.input.nums].sort((a, b) => a - b)[index]} active={step.value === -1 ? -1 : [...run.input.nums].sort((a, b) => a - b).indexOf(step.value)} />
    <output aria-label="Groups">{`Groups so far: ${step.groups}; current group starts at ${step.start}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function PartitionByDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Sorted values let each group be a contiguous run, so the greedy choice is to extend the current group as far as k allows.</p>
    <p>A value that is more than k above the group start cannot join it, and starting a new group there is never worse.</p>
  </>} />
}
