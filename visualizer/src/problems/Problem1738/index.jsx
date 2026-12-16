import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1738',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with matrix (rows of integers) and k (1-indexed rank)',
  url: 'https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/',
  question: "Find the k-th largest value of prefix XORs over a grid's rectangles.",
  intuition: 'Each cell holds the XOR of the rectangle from the top-left corner. Build every cell, collect the values, and sort to pick the k-th largest.',
  approaches: [
    { name: "Prefix XOR then sort", intuition: "Build the two-dimensional prefix XOR values, collect them, and sort to pick the k-th largest.", time: "O(mn log(mn))", space: "O(mn)" },
  ],
}

export default function Problem1738Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Each cell's value is the XOR of the rectangle from (0, 0). Inclusion and exclusion with XOR removes the overlap.</p>
      <p>After computing every prefix, sorting the values gives the kth largest directly.</p>
    </>}
  />
}
