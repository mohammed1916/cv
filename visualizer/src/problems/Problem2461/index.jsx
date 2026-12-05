import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2461',
  phases: [
    { id: 'slide', label: 'Slide', description: 'Move the window of length k one step to the right.' },
    { id: 'done', label: 'Result', description: 'Return the best sum of a window with k distinct values.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [7, 2, 7, 5, 3], "k": 2}',
  url: 'https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/',
  complexity: 'O(n) time and O(k) extra space for the window counts.',
  question: "Find the largest sum of a length-k subarray whose values are all distinct.",
  approaches: [
    { name: "Sliding window with counts", intuition: "Slide a window of size k, tracking counts so repeated values are detected immediately.", time: "O(n)", space: "O(k)" },
  ],
  examples: [
    { label: 'Mixed values, window 2', input: '{"nums":[7,2,7,5,3],"k":2}' },
    { label: 'Repeat at the start', input: '{"nums":[3,3,1,6],"k":2}' },
    { label: 'Single value', input: '{"nums":[9],"k":1}' },
    { label: 'Every window repeats', input: '{"nums":[4,2,4],"k":3}' },
    { label: 'Distinct run, window 4', input: '{"nums":[1,2,3,1,2,3,4],"k":4}' },
    { label: 'Large values', input: '{"nums":[100,1,100,2],"k":2}' },
  ],
}

export default function MaxSumDistinctWindow() {
  return <AlgorithmWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
    const nums = run.input.nums
    return <>
      <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={step.r}
        roleAt={i => (step.l >= 0 && i === step.l ? 'l' : i === step.r ? 'r' : step.l >= 0 && i >= step.l && i <= step.r ? 'window' : '')} />
      <output aria-label="Window">{step.l >= 0 ? `sum ${step.sum}, distinct ${step.distinct} of ${run.input.k}` : `best ${step.best}`}</output>
      <p role="status">{step.message}</p>
    </>
  }} renderReasoning={() => <>
    <p>Only windows of exactly length k are candidates. Slide one window across the array, keeping a count of each value so that repeats are visible.</p>
    <p>A window counts only when its number of distinct values is exactly k, which is the same as having no repeats. Keep the best sum among those windows.</p>
  </>} />
}
