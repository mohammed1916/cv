import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Collect the values of nums and start at k.' },
    { id: 'check', label: 'Check', description: 'Is the candidate multiple present?' },
    { id: 'step', label: 'Next', description: 'Move to the next multiple of k.' },
    { id: 'done', label: 'Result', description: 'Report the first missing multiple.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers) and k',
  url: 'https://leetcode.com/problems/smallest-missing-multiple-of-k/',
  complexity: 'O(n + m) where m is the answer divided by k. The visualization caps nums at 20 values.',
  question: "Find the smallest positive multiple of k that is missing from an array.",
  approaches: [
    { name: "Scan upward by k", intuition: "Scan multiples of k in order and return the first one not present in the array.", time: "O(n + m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Gap at 2', input: '{"nums":[3,4,6,8],"k":2}' },
    { label: 'Skip to 6', input: '{"nums":[2,4,3],"k":2}' },
    { label: 'Single value', input: '{"nums":[1],"k":1}' },
    { label: 'Equal values', input: '{"nums":[4,4,4],"k":4}' },
    { label: 'Largest values allowed', input: '{"nums":[100,100,100,100],"k":100}' },
    { label: 'Long run: 20 values', input: '{"nums":[78,1,48,95,18,21,64,95,6,9,64,23,78,85,36,27,58,17,100,19],"k":7}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at}
      roleAt={i => (run.input.nums[i] === step.m ? 'candidate' : '')} />
    <output aria-label="Candidate multiple">{`k = ${run.input.k}, candidate ${step.m}, ${step.ok === false ? 'missing' : step.ok ? 'present' : 'checking'}`}</output>
  </>

const renderReasoning = () => <>
    <p>The answer is a multiple of k, so only the multiples k, 2k, 3k, ... need checking, in increasing order.</p>
    <p>A set makes each membership test constant time, and the first multiple that is absent is the smallest one.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SmallestMissingMultipleOfK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
