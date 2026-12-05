import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const definition = {
  number: '2393',
  phases: [
    { id: 'grow', label: 'Extend', description: 'The value is larger than its left neighbour, so the increasing run grows.' },
    { id: 'restart', label: 'Restart', description: 'The value is not larger, so only the one-element subarray starts a new run.' },
    { id: 'done', label: 'Result', description: 'Return the total count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [1, 3, 5, 4, 7]}',
  url: 'https://leetcode.com/problems/count-strictly-increasing-subarrays/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Count the strictly increasing subarrays of an array.",
  approaches: [
    { name: "Run length accumulation", intuition: "Each run of increasing values of length L contributes L times L plus one over two subarrays.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed rises', input: '{"nums":[4,6,2,3,9]}' },
    { label: 'Plateau', input: '{"nums":[5,5,1,2]}' },
    { label: 'Single value', input: '{"nums":[4]}' },
    { label: 'All equal', input: '{"nums":[9,9,9,9]}' },
    { label: 'Alternating extremes', input: '{"nums":[1,9,1,9,1,9,1,9,1,9,1,9,1,9]}' },
    { label: 'Long run: 14 values', input: '{"nums":[6,2,1,5,3,8,7,2,7,2,3,8,8,4]}' },
  ],
}

export default function IncreasingSubarrays() {
  return <AlgorithmWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.r}
      roleAt={i => (step.l >= 0 && i === step.l ? 'l' : i === step.r ? 'r' : step.l >= 0 && i >= step.l && i <= step.r ? 'window' : '')} />
    <output aria-label="Count">{`${step.count} so far`}</output>
    <p role="status">{step.message}</p>
  </>} renderReasoning={() => <>
    <p>Every subarray that ends at r and is strictly increasing starts somewhere inside the current increasing run. If the run has length L, it contributes L subarrays ending at r.</p>
  </>} />
}
