import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The stack begins empty.' },
    { id: 'read', label: 'Read', description: 'Take the next value from the array.' },
    { id: 'merge', label: 'Merge', description: 'The top equals the current value, so combine them.' },
    { id: 'push', label: 'Push', description: 'Place the current value on the stack.' },
    { id: 'done', label: 'Complete', description: 'Return the stack as the merged array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON object with nums)',
  url: 'https://leetcode.com/problems/merge-adjacent-equal-elements/',
  complexity: 'O(n) amortized time and O(n) space. The visualization caps input at 30 values.',
  question: "Merge adjacent equal elements repeatedly, where a merge can cascade to the left.",
  approaches: [
    { name: "Stack with cascading merges", intuition: "Each new value merges with equal stack tops, and merges can continue to the left.", time: "O(n) amortised", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[3,1,1,2]}' },
    { label: 'Cascade', input: '{"nums":[1,1,2]}' },
    { label: 'No merge', input: '{"nums":[3,7,5]}' },
    { label: 'One value', input: '{"nums":[9]}' },
    { label: 'Equal pair cascade', input: '{"nums":[2,2]}' },
    { label: 'Largest values merge at the top', input: '{"nums":[100000,100000]}' },
    { label: 'Long run: 30 values', input: '{"nums":[3,3,2,1,2,2,1,4,2,1,2,3,3,2,4,4,4,4,3,4,4,4,1,2,3,3,4,2,3,2]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Input" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i < step.index ? 'read' : '')} />
    <output aria-label="Stack">{`Stack: [${step.stack.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MergeAdjacentEqual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Only the top of the stack can merge with the current value. A merge can create a value that matches the new top, so the check repeats until the top differs.</p>
  </>} />
}
