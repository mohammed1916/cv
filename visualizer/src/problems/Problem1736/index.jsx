import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import View from './View'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1736',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON string HH:MM where any digit may be ?',
  url: 'https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/',
  question: "Replace the hidden digits of a time string to get the latest valid time.",
  intuition: 'Fill the digits from left to right, each as large as the clock allows. Only the hour tens digit needs to look at the next digit.',
  approaches: [
    { name: "Greedy digit by digit", intuition: "Pick each hidden digit as large as the time limits allow.", time: "O(1)", space: "O(1)" },
  ],
}

export default function Problem1736Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Fill the digits from the left, always taking the largest digit that still leaves a valid time.</p>
      <p>The first hour digit depends on the second: 2 only when the hour can be 20 to 23.</p>
    </>}
  />
}
