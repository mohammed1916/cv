import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2149',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Equal positives and negatives as a JSON array',
  url: 'https://leetcode.com/problems/rearrange-array-elements-by-sign/',
  complexity: 'O(n) time and O(n) space for the output.',
  question: "Rearrange an array so positive and negative numbers alternate, starting with a positive, keeping each sign's original order.",
  approaches: [
    { name: "Two write pointers", intuition: "Write positives into even slots and negatives into odd slots, each in the order they appear.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Already alternating', input: '[4,-3,2,-7]' },
    { label: 'Negatives first', input: '[-2,-5,6,3]' },
    { label: 'Smallest pair', input: '[1,-1]' },
    { label: 'Repeated magnitudes', input: '[-5,5,-5,5]' },
    { label: 'Long run of negatives', input: '[-4,-6,-8,1,2,3]' },
  ],
}

export default function Problem2149Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => (
        <>
          <IndexedSequence label="Input (current value highlighted)" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.i} roleAt={() => ''} />
          <IndexedSequence label="Output (p writes even slots, q writes odd slots)" length={step.result.length} valueAt={i => (step.result[i] === null ? '·' : step.result[i])} active={-1} roleAt={i => (i === step.p ? 'p' : i === step.q ? 'q' : '')} />
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
