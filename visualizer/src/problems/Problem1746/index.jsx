import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1746',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  examples,
  complexity,
  inputLabel: 'JSON array of integers (exactly one element is squared)',
  url: 'https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/',
  question: "Replace one element with its square to maximise the sum of a subarray.",
  intuition: 'Track the best subarray sums with and without the operation used, one value at a time.',
  approaches: [
    { name: "DP with one squared element", intuition: "Track the best subarray sums with and without the operation used.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1746Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Two running values are kept per position: the best subarray ending here without the squared element, and with it.</p>
      <p>Squaring never lowers a value, so the best sum using the square is at least the plain best sum.</p>
    </>}
  />
}
