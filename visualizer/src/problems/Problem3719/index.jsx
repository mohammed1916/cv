import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No balanced subarray is known yet.' },
    { id: 'window', label: 'Start index', description: 'Begin with empty even and odd sets.' },
    { id: 'extend', label: 'Extend', description: 'Add the next value to the matching set.' },
    { id: 'check', label: 'Check', description: 'Compare the distinct even and odd counts.' },
    { id: 'update', label: 'Update', description: 'Keep the longer balanced subarray.' },
    { id: 'done', label: 'Result', description: 'Report the longest balanced length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers)',
  url: 'https://leetcode.com/problems/longest-balanced-subarray-i/',
  complexity: 'O(n^2) subarrays with set updates. The visualization caps nums at 16 values.',
  question: "Find the length of the longest balanced subarray of an array.",
  approaches: [
    { name: "Check every subarray", intuition: "Check each subarray with set updates and keep the longest balanced one.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Whole array', input: '{"nums":[1,2,3,4]}' },
    { label: 'Mixed run', input: '{"nums":[2,5,4,3,8]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[7,7]}' },
    { label: 'Alternating extremes', input: '{"nums":[100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1]}' },
    { label: 'Long run: 16 values', input: '{"nums":[3,6,89,76,99,46,25,8,71,10,89,100,51,50,61,72]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at}
      roleAt={i => (step.start >= 0 && step.at >= 0 && i === step.start ? 'l' : step.start >= 0 && step.at >= 0 && i === step.at ? 'r' : step.start >= 0 && step.at >= 0 && i > step.start && i < step.at ? 'window' : '')} />
    <div className="algorithm-sets" aria-label="Distinct values in the window">
      <p>{`Distinct evens: ${step.evens && step.evens.length ? step.evens.join(', ') : 'none'}`}</p>
      <p>{`Distinct odds: ${step.odds && step.odds.length ? step.odds.join(', ') : 'none'}`}</p>
    </div>
    <output aria-label="Balance state">{`start ${step.start >= 0 ? step.start : 'none'}, best ${step.best}, ${step.ok === false ? 'unbalanced' : step.ok ? 'balanced' : 'scanning'}`}</output>
  </>

const renderReasoning = () => <>
    <p>Every subarray is considered by fixing its start (left pointer) and growing its end (right pointer), keeping a set of distinct evens and a set of distinct odds.</p>
    <p>Repeated values do not change the distinct counts, so only the first occurrence of each value matters.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function LongestBalancedSubarrayI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
