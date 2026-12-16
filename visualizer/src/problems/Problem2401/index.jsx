import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2401',
  phases: [
    { id: 'shrink', label: 'Shrink', description: 'Drop the left value until the new value shares no bit with the window.' },
    { id: 'grow', label: 'Grow', description: 'Add the value to the window and record its length.' },
    { id: 'done', label: 'Result', description: 'Return the longest window seen.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [5, 2, 8, 1, 4]}',
  url: 'https://leetcode.com/problems/longest-nice-subarray/',
  complexity: 'O(n) time and O(1) extra space. The window keeps the OR of its values, and each pointer moves right at most n times.',
  question: "Find the longest subarray where every pair of elements has no common set bit.",
  approaches: [
    { name: "Sliding window with OR mask", intuition: "Keep the OR of the window, and shrink from the left while the next value shares a bit with it.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four-value run after a clash', input: '{"nums":[5,2,8,1,4]}' },
    { label: 'Single value', input: '{"nums":[17]}' },
    { label: 'Repeated values', input: '{"nums":[6,6,6]}' },
    { label: 'All powers of two', input: '{"nums":[1,2,4,8,16]}' },
    { label: 'Several drops', input: '{"nums":[1,2,4,8,3]}' },
    { label: 'High bit', input: '{"nums":[31,16,8]}' },
  ],
}

export default function LongestNiceSubarray() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.r}
      roleAt={i => (step.l >= 0 && i === step.l ? 'l' : i === step.r ? 'r' : step.l >= 0 && i >= step.l && i <= step.r ? 'window' : '')} />
    <output aria-label="Bits used by the window">{`bits in use ${step.used.toString(2).padStart(6, '0')}`}</output>
    <output aria-label="Longest">{`longest ${step.best}`}</output>
    <p role="status">{step.message}</p>
  </>} renderReasoning={() => <>
    <p>A subarray is nice when no two of its values share a set bit. Keep the OR of the window: a new value is allowed exactly when it shares no bit with that OR.</p>
    <p>When the new value clashes, remove values from the left by XOR-ing them out of the OR. Since each value is only in the window once, the OR stays exact.</p>
  </>} />
}
