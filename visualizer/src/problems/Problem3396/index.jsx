import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty set at the right end.' },
    { id: 'extend', label: 'Extend', description: 'This value keeps the suffix distinct.' },
    { id: 'repeat', label: 'Repeat', description: 'This value already appears later.' },
    { id: 'done', label: 'Result', description: 'Report the number of operations.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers from 1 to 5)',
  url: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/',
  complexity: 'O(n) time and O(n) space for the set of seen values.',
  question: "Find the fewest operations, each removing the first few values, that leave an array with all distinct values.",
  approaches: [
    { name: "Scan from the right", intuition: "Find the longest suffix with distinct values, and remove from the front until the rest is distinct.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,2,5,4,1,3]}' },
    { label: 'Example 2', input: '{"nums":[3,3,3,3,1,2,4,5]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[5,5,5,5]}' },
    { label: 'Every value appears', input: '{"nums":[1,2,3,4,5,1,2,3,4,5,1,2]}' },
    { label: 'Long run: 12 values', input: '{"nums":[2,3,4,1,3,5,2,4,3,5,1,1]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i === step.start && step.start < run.input.nums.length ? 'l' : i === run.input.nums.length - 1 && step.start < run.input.nums.length ? 'r' : i > step.start ? 'suffix' : '')} />
    <output aria-label="Distinct suffix">{`suffix starts at ${step.start}. ${step.message}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumNumberOfOperationsToMakeElementsDistinct() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each operation removes three elements from the front, so only the suffix that remains matters.</p>
    <p>The shortest distinct suffix is found by growing it from the right until a value repeats.</p>
  </>} />
}
