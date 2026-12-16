import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1636',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of integers',
  url: 'https://leetcode.com/problems/sort-array-by-increasing-frequency/',
  question: "Sort an array so values with lower frequency come first, and ties go to the larger value first.",
  intuition: 'Count each value once, then sort the distinct values by count and then by larger value first. Writing each value out as a block gives the answer.',
  approaches: [
    { name: "Count then sort", intuition: "Count each value, then sort with a comparator on frequency and value.", time: "O(n log n)", space: "O(n)" },
  ],
}

export default function Problem1636Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Frequency is the first sort key, so every value stays together in one block.</p>
      <p>Within a block of equal frequency, the larger value goes first.</p>
    </>}
  />
}
