import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PairCountView from './PairCountView'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import storyguide from './storyGuide.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2206',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array with an even number of integers, e.g. [6,6,2,2,9,9]',
  url: 'https://leetcode.com/problems/divide-array-into-equal-pairs/',
  complexity: 'O(n) time and O(n) space for the counts. The visualizer caps the array at 16 values from 1 to 9.',
  question: "Decide whether an array can be split into pairs of equal values.",
  approaches: [
    { name: "Count parity per value", intuition: "Every value must occur an even number of times, so count occurrences and check each count.", time: "O(n)", space: "O(n)" },
    { name: "Sort and pair neighbours", intuition: "Sort the array and check that each neighbouring pair matches.", time: "O(n log n)", space: "O(1) extra" },
  ],
  examples: [
    { label: 'Smallest pair', input: '[7,7]' },
    { label: 'Many pairs of one value', input: '[4,4,4,4,4,4]' },
    { label: 'Even length, odd count', input: '[1,1,2,3,3,3]' },
    { label: 'All distinct', input: '[2,6,9,3]' },
    { label: 'Smallest and largest values', input: '[9,1,9,1]' },
    { label: 'Two odd counts', input: '[1,1,1,2,2,2]' },
  ],
}

export default function Problem2206Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <PairCountView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
