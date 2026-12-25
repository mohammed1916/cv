import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bracket the answer', description: 'The answer lies between the smallest and largest value.' },
    { id: 'check', label: 'Test a guess', description: 'Ask whether a subarray of length at least k reaches the guessed average.' },
    { id: 'done', label: 'Complete', description: 'Report the highest feasible average.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers and minimum length (JSON)',
  url: 'https://leetcode.com/problems/maximum-average-subarray-ii/',
  complexity: 'O(n log(range / precision)) time with prefix sums. The visualization caps input at 30 values and runs a fixed 40 iterations.',
  question: "Find the maximum average of a contiguous subarray whose length is at least k.",
  intuition: "We do this step and repeat it, halving the range of guesses, until 40 halvings have run, keeping the highest guess that is still reachable.",
  approaches: [
    { name: "Binary search on the answer", intuition: "Subtract a guessed average from each value and check whether a subarray of length at least k has a non-negative sum.", time: "O(n log(range))", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,12,-5,-6,50,3],"k":4}' },
    { label: 'Single value', input: '{"nums":[5],"k":1}' },
    { label: 'Two values', input: '{"nums":[-1,4],"k":1}' },
    { label: 'All equal values', input: '{"nums":[2,2,2,2],"k":2}' },
    { label: 'Largest values, length 30', input: '{"nums":[1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000,1000,-1000],"k":1}' },
    { label: 'All negative', input: '{"nums":[-3,-1,-2],"k":2}' },
    { label: 'Long run: 30 values', input: '{"nums":[-972,522,-458,-605,-273,-680,289,-365,-377,644,338,783,912,-278,-609,86,105,669,361,-5,-332,-247,-447,62,176,-546,-850,88,-985,-294],"k":10}' },
  ],
}

export default function MaximumAverageSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Values" length={run.nums.length} valueAt={i => run.nums[i]} />
    <AnswerRangeBar title="Average search" min={Math.min(...run.nums)} max={Math.max(...run.nums)}
      low={step.lo} high={step.hi} probe={step.mid} verdict={step.feasible} />
    <output aria-label="Search range">
      {`Answer range [${step.lo.toFixed(4)}, ${step.hi.toFixed(4)}]`}
      {step.mid !== null && `, testing average ${step.mid.toFixed(4)}: ${step.feasible ? 'reachable' : 'not reachable'}`}
    </output>
  </>} renderReasoning={() => <>
    <p>The average of a subarray is at least a guess g exactly when the values minus g have a non-negative sum over that subarray. Prefix sums of the shifted values give that test in linear time.</p>
    <p>Each step halves the range of possible averages. The highest guess that passes is the answer.</p>
  </>} />
}
