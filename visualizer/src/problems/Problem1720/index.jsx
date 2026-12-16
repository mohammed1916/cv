import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  number: '1720',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with encoded (the XOR of neighbours) and first (arr[0])',
  url: 'https://leetcode.com/problems/decode-xored-array/',
  question: "Recover an original array from its encoded form, where each encoded value is the XOR of two neighbours.",
  intuition: 'XOR undoes itself, so each next value is the previous value XOR the encoded value. One left-to-right pass rebuilds the array.',
  approaches: [
    { name: "Chain XOR", intuition: "Each next value is the previous value XOR the encoded value.", time: "O(n)", space: "O(n)" },
  ],
}

export default function Problem1720Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>XOR undoes itself: if encoded[i] = arr[i] XOR arr[i+1], then arr[i+1] = arr[i] XOR encoded[i].</p>
      <p>So the array can be rebuilt from its first element, one step at a time.</p>
    </>}
  />
}
