import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Set the search bounds from 0 to the largest value.' },
    { id: 'probe', label: 'Check limit', description: 'Check that every prefix total fits within the candidate limit times its length.' },
    { id: 'done', label: 'Answer', description: 'Report the smallest maximum that can be reached.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 8 integers, 0 to 10) (JSON)',
  url: 'https://leetcode.com/problems/minimize-maximum-of-array/',
  complexity: 'O(n log(max value)) time. The visualization caps the input at 8 values.',
  question: "Move units from each position to the left neighbour as needed, and find the smallest possible maximum value in the array.",
  approaches: [
    { name: "Binary search on the limit", intuition: "Test whether a candidate maximum lets every excess be carried left without going negative.", time: "O(n log(max value))", space: "O(1)" },
    { name: "Prefix averages", intuition: "The answer is the largest ceiling of a prefix sum divided by its length, found in one scan.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: five values', input: '{"nums":[2,0,9,4,4]}' },
    { label: 'Own: two values', input: '{"nums":[5,8]}' },
    { label: 'Single number', input: '{"nums":[0]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4]}' },
    { label: 'Largest values', input: '{"nums":[10,0,10,0,10,0,10,0]}' },
    { label: 'Long run: 8 numbers', input: '{"nums":[5,3,9,5,6,5,7,1]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <AnswerRangeBar title="Maximum search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => i === step.broke ? 'too large' : ''} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizeMaximumOfArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Moves only shift value to the left. The final first element is at least the average of the prefix, so every prefix average is a lower bound on the maximum.</p>
    <p>The prefix averages are also achievable, so the answer is the largest prefix average rounded up, and a limit passes exactly when every prefix fits.</p>
  </>} />
}
