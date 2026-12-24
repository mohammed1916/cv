import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Any two neighbours start a run of length 2.' },
    { id: 'extend', label: 'Extend', description: 'The value is the sum of the two before it, so the run grows.' },
    { id: 'reset', label: 'Restart', description: 'The value breaks the pattern, so the run restarts at 2.' },
    { id: 'compare', label: 'Compare', description: 'Keep the longest run seen.' },
    { id: 'done', label: 'Complete', description: 'Report the longest run.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums, for example {"nums":[1,1,1,1,2,3,5,1]}',
  url: 'https://leetcode.com/problems/longest-fibonacci-subarray/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the array at 12 values.',
  question: "Find the longest subarray that forms a Fibonacci-like run.",
  approaches: [
    { name: "Extend or restart", intuition: "Scan once, extending the current run when the next value fits and restarting otherwise.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,1,1,1,2,3,5,1]}' },
    { label: 'Example 2', input: '{"nums":[5,2,7,9,16]}' },
    { label: 'Minimum length', input: '{"nums":[1,1,1]}' },
    { label: 'Tie run of ones', input: '{"nums":[1,1,1,1,1,1]}' },
    { label: 'Largest values allowed', input: '{"nums":[1000000000,1000000000,1]}' },
    { label: 'Long run: 12 values', input: '{"nums":[28,47,50,31,30,33,28,19,26,45,38,19]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} roleAt={index => (index <= step.index && index >= step.index - step.run + 1 && step.run > 2 ? 'run' : '')} />
    <output aria-label="Run">{`Current run: ${step.run}, best: ${step.best}`}</output>
  </>

const renderReasoning = () => <>
    <p>A run is a contiguous stretch where each value equals the sum of the two values before it. Any two neighbours always form a run of length 2.</p>
    <p>Scanning left to right, the run grows when the pattern continues and restarts at 2 when it breaks, so one pass finds the longest run.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function LongestFibonacciSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
