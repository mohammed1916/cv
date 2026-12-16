import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2134',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Circular array of 0s and 1s as JSON',
  url: 'https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/',
  complexity: 'O(n) time with a sliding window over the circle; O(1) extra space.',
  question: "Find the fewest swaps needed to group all ones into one block, where the array is treated as a circle.",
  approaches: [
    { name: "Sliding window over the circle", intuition: "The ones gather into some circular window of length k (the number of ones); the answer is k minus the largest count of ones in such a window.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Wraps around', input: '[1,0,1,0,1,0,0,1]' },
    { label: 'Already grouped', input: '[0,1,1,1,0]' },
    { label: 'Single value', input: '[1]' },
    { label: 'Equal split around the circle', input: '[1,0,1,0]' },
    { label: 'No ones to group', input: '[0,0,0]' },
    { label: 'Largest input, one zero', input: '[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0]' },
    { label: 'Long run: 30 values', input: '[0,1,0,1,1,0,0,0,1,1,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,0,0,1,0]' },
  ],
}

export default function Problem2134Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => (
        <>
          <IndexedSequence label="Circular array (window l to r, wrapping)" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.l >= 0 ? step.l : -1} roleAt={i => (i === step.l ? 'l' : i === step.r ? 'r' : '')} />
          <p>Ones inside: {step.inside} · best: {step.best}</p>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
