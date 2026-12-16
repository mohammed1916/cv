import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HalvingView from './HalvingView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2208',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of integers from 1 to 20, up to 8 values, e.g. [9,6,6]',
  url: 'https://leetcode.com/problems/minimum-operations-to-halve-array-sum/',
  complexity: 'O(n + k log n) time with a heap, where k is the number of halvings. The visualizer caps the array at 8 values up to 20.',
  question: "Find the fewest halving operations needed to reduce the sum of an array by at least half.",
  approaches: [
    { name: "Max-heap greedy", intuition: "Always halve the current largest value, since that removes the most sum.", time: "O(n log n + k log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Single value', input: '[9]' },
    { label: 'Two equal values', input: '[6,6]' },
    { label: 'One dominant value', input: '[16,2,2]' },
    { label: 'Exact half reached', input: '[5,5,5]' },
    { label: 'Same value halved twice', input: '[20,1]' },
    { label: 'Fractional halves', input: '[1,2,3]' },
  ],
}

export default function Problem2208Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <HalvingView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
