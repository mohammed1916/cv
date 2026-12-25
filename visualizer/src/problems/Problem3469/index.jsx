import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the full array and nothing at the front.' },
    { id: 'remove', label: 'Remove pair', description: 'Remove two of the first three elements for the cheapest total.' },
    { id: 'finish', label: 'Finish', description: 'Fewer than three remain, so remove them together.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum total cost.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums, for example {"nums": [6,2,8,4]}',
  url: 'https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/',
  complexity: 'O(n^2) states with O(1) work each. The visualization caps n at 60.',
  question: "Remove elements from an array in pairs with a cost rule, and find the minimum total cost.",
  approaches: [
    { name: "Memoized state search", intuition: "Store the best cost for each pair of next index and leftover front element.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[6,2,8,4]}' },
    { label: 'Example 2', input: '{"nums":[2,1,3,3]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[3,3,3,3]}' },
    { label: 'Largest values', input: '{"nums":[1000000,1,1000000]}' },
    { label: 'Strictly decreasing', input: '{"nums":[9,7,5,3,1]}' },
    { label: 'Long run: 60 values', input: '{"nums":[19509,18755,20187,17517,1579,8948,28740,3751,11993,17480,12487,18257,23057,847,25536,25309,13795,7720,5273,12930,19951,2659,22776,18684,14187,24088,6568,28422,29171,11972,32328,25496,2324,487,26550,25568,17046,11102,9529,14082,25997,13696,20593,14736,26142,12027,31742,9416,530,31341,8435,3472,6684,31682,30457,22322,21482,16208,9027,5591]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.next < run.input.nums.length ? step.next : -1} roleAt={index => (index < step.next ? 'removed' : '')} />
    <output aria-label="Running cost">{`Cost so far: ${step.cost}, leftover at front: ${step.front >= 0 ? run.input.nums[step.front] : 'none'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RemoveArrayCost() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each move removes two of the first three remaining elements and pays the larger of the two.</p>
    <p>The element not removed stays at the front, so the state is just the front and the next unread position.</p>
  </>} />
}
