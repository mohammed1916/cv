import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Tally each value and how many values share each count.' },
    { id: 'scan', label: 'Scan', description: 'Check the next value in array order.' },
    { id: 'found', label: 'Found', description: 'This value has a count no other value shares.' },
    { id: 'done', label: 'Complete', description: 'Report the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON object with nums)',
  url: 'https://leetcode.com/problems/first-element-with-unique-frequency/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 30 values.',
  question: "Find the first value in an array whose frequency is unique among all frequencies.",
  approaches: [
    { name: "Count frequencies of frequencies", intuition: "Count each value, then count how many values share each count; the first value with a unique count wins.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[20,10,30,30]}' },
    { label: 'Example 2', input: '{"nums":[20,20,10,30,30,30]}' },
    { label: 'No answer', input: '{"nums":[10,10,20,20]}' },
    { label: 'One value', input: '{"nums":[10]}' },
    { label: 'Equal pair', input: '{"nums":[20,20]}' },
    { label: 'Largest values', input: '{"nums":[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100]}' },
    { label: 'Long run: 30 values', input: '{"nums":[54,21,29,70,71,54,11,53,44,55,86,11,83,91,82,76,72,15,60,28,70,17,9,19,84,40,87,82,31,59]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index} />
    <output aria-label="Answer">{step.result === null ? `Checking ${step.value ?? '-'}` : `Answer: ${step.result}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FirstUniqueFrequency() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The first table counts each value. The second table counts how many values share each count, so a value is a valid answer when its count appears exactly once in that second table.</p>
  </>} />
}
