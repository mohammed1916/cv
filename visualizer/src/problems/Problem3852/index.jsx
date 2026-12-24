import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Tally how often each value appears.' },
    { id: 'x', label: 'Choose x', description: 'Take the next smallest value as x.' },
    { id: 'check', label: 'Check y', description: 'This larger value has the same count as x.' },
    { id: 'found', label: 'Found', description: 'This larger value has a different count.' },
    { id: 'done', label: 'Complete', description: 'Report the pair.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON object with nums)',
  url: 'https://leetcode.com/problems/smallest-pair-with-different-frequencies/',
  complexity: 'O(n + d^2) time where d is the number of distinct values. The visualization caps input at 30 values.',
  question: "Find the smallest pair of values x and y, with y larger than x, whose counts differ.",
  approaches: [
    { name: "Count then scan", intuition: "Count each value once, then take the smallest x and the smallest larger y with a different count.", time: "O(n + d^2)", space: "O(d)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,1,2,2,3,4]}' },
    { label: 'No pair', input: '{"nums":[1,5]}' },
    { label: 'Single value', input: '{"nums":[7]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4]}' },
    { label: 'Extreme values 1 and 100', input: '{"nums":[100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1]}' },
    { label: 'Long run: 30 values', input: '{"nums":[93,20,21,27,17,7,72,10,69,5,25,39,71,3,17,92,17,38,38,60,77,94,53,20,41,16,63,73,30,41]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1}
      roleAt={i => (run.input.nums[i] === step.x ? 'x' : run.input.nums[i] === step.y ? 'y' : '')} />
    <output aria-label="Pair">{`x: ${step.x ?? '-'}, y: ${step.y ?? '-'}${step.result ? `, answer: [${step.result.join(', ')}]` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SmallestPairDifferentFrequencies() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>x is taken in increasing order, so the first valid pair found has the smallest x. For that x, the first y with a different count is the smallest such y.</p>
  </>} />
}
