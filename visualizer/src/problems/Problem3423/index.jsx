import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a best difference of zero.' },
    { id: 'pair', label: 'Neighbour pair', description: 'Compare each element with the next one, wrapping from the last to the first.' },
    { id: 'better', label: 'New best', description: 'This absolute difference is the largest so far.' },
    { id: 'done', label: 'Complete', description: 'Report the largest adjacent difference.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (2 to 12 integers from -100 to 100)',
  url: 'https://leetcode.com/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "In a circular array, find the largest absolute difference between two neighbouring values.",
  approaches: [
    { name: "Single scan with wraparound", intuition: "Compare each value with its right neighbour, and the last value with the first.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,4]}' },
    { label: 'Example 2', input: '{"nums":[-5,-10,-5]}' },
    { label: 'Smallest pair', input: '{"nums":[0,0]}' },
    { label: 'Equal values tie', input: '{"nums":[7,7,7]}' },
    { label: 'Extreme values', input: '{"nums":[100,-100,100,-100,100,-100,100,-100,100,-100,100,-100]}' },
    { label: 'Long run: 12 numbers', input: '{"nums":[-78,89,31,-84,-81,-79,-70,-55,56,-40,35,-1]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const pair = step.at === null ? [] : [step.at, step.next]
    return <>
      <IndexedSequence label="Circular array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at ?? -1}
        roleAt={i => (pair.includes(i) ? 'pair' : '')} />
      <output aria-label="Best difference">{`Best difference so far: ${step.best}${step.gap !== null ? `, this pair: ${step.gap}` : ''}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxAdjacentDifference() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The array is circular, so the last element has a neighbour too: the first element.</p>
    <p>Taking the absolute difference of every neighbour pair, with the index wrapping, covers all adjacent pairs exactly once.</p>
  </>} />
}
