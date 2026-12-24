import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no distinct values.' },
    { id: 'new', label: 'New value', description: 'A positive value not seen before.' },
    { id: 'repeat', label: 'Repeat', description: 'A positive value already counted.' },
    { id: 'skip', label: 'Zero', description: 'Zeros need no operation.' },
    { id: 'done', label: 'Result', description: 'The distinct positive count is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (non-negative integers)',
  url: 'https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/',
  complexity: 'O(n) time and O(n) space with a set of positive values.',
  question: "Find the fewest operations to make all values zero, where each operation subtracts the same positive amount from every positive value.",
  approaches: [
    { name: "Count distinct positive values", intuition: "Each distinct positive value needs one operation, so count the distinct positive values.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: four values with zero', input: '{"nums":[2,8,0,6]}' },
    { label: 'All zero', input: '{"nums":[0,0,0]}' },
    { label: 'Single positive value', input: '{"nums":[7]}' },
    { label: 'Repeated value counts once', input: '{"nums":[2,2,2,2]}' },
    { label: 'Largest input: 24 values', input: '{"nums":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]}' },
    { label: 'Long run: 24 values', input: '{"nums":[15,6,68,92,24,98,30,1,55,99,23,84,7,32,17,10,69,14,14,79,42,13,14,26]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at}
      roleAt={i => (i === step.at && step.phase === 'new' ? 'new' : i === step.at && step.phase === 'repeat' ? 'repeat' : '')} />
    <output aria-label="Distinct positive values">{`seen = {${step.seen.join(', ')}}, count ${step.seen.length}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MakeArrayZero() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every operation subtracts the smallest positive value from all positive entries, so each distinct positive value needs exactly one operation.</p>
    <p>A set records the distinct positive values, and its size is the answer.</p>
  </>} />
}
