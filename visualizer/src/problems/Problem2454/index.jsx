import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const definition = {
  number: '2454',
  phases: [
    { id: 'scan', label: 'Scan', description: 'Pop the indices that now have a greater value, and move waiting indices between stacks.' },
    { id: 'done', label: 'Result', description: 'Return the second greater value for each index.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [3, 1, 4, 1, 5]}',
  url: 'https://leetcode.com/problems/next-greater-element-iv/',
  complexity: 'O(n) time and O(n) space with two monotonic stacks. Each index moves between stacks at most once.',
  question: "For each element, find the second strictly greater value to its right, or -1 if there is none.",
  approaches: [
    { name: "Two monotonic stacks", intuition: "One stack waits for a first greater value, and a second stack waits for the second; each index moves between them at most once.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[3,1,4,1,5]}' },
    { label: 'Mixed rises', input: '{"nums":[2,5,1,6,4,8]}' },
    { label: 'Single value', input: '{"nums":[0]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7]}' },
    { label: 'Largest values', input: '{"nums":[9,0,9,0,9,0,9,0,9,0,9,0]}' },
    { label: 'Long run: 12 values', input: '{"nums":[8,9,1,7,3,7,5,7,9,7,3,7]}' },
  ],
}

export default function SecondGreater() {
  return <AlgorithmWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
    const nums = run.input.nums
    return <>
      <IndexedSequence label="values" length={nums.length} valueAt={i => nums[i]} active={step.i}
        roleAt={i => (step.secondIdx.includes(i) ? 'second' : step.firstIdx.includes(i) ? 'first' : step.ans[i] !== -1 ? 'answered' : '')} />
      <p aria-label="First stack">{`first stack (values): ${step.first.join(', ') || 'empty'}`}</p>
      <p aria-label="Second stack">{`second stack (values): ${step.second.join(', ') || 'empty'}`}</p>
      <output aria-label="Answers">{`answers ${step.ans.join(', ')}`}</output>
      <p role="status">{step.message}</p>
    </>
  }} renderReasoning={() => <>
    <p>Each index waits for its first greater value, then for its second. Two stacks hold them: the first holds indices still waiting for a first greater value, the second holds indices that already have one.</p>
    <p>When a value arrives, it resolves the second stack first, then moves the indices it resolves the first greater value for onto the second stack, keeping order.</p>
  </>} />
}
