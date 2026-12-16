import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1708',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples: edgeExamples.map(({ label, input }) => ({ label, input })),
  complexity,
  inputLabel: 'Object with nums (distinct integers) and k (window length)',
  url: 'https://leetcode.com/problems/largest-subarray-length-k/',
  question: "Find the lexicographically largest subarray of a fixed length k.",
  approaches: [
    { name: "Largest start wins", intuition: "The best window starts at the largest value that still leaves room for k elements.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1708Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Two subarrays of the same length are compared at their first difference. Because the values are distinct, the first element decides.</p>
      <p>So the largest subarray starts at the largest value among the positions that leave room for k elements.</p>
    </>}
  />
}
