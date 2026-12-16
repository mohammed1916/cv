import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1630',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with nums and the query arrays l and r (inclusive indices)',
  url: 'https://leetcode.com/problems/arithmetic-subarrays/',
  question: 'For several ranges of an array, decide whether the values in each range can be rearranged into an arithmetic sequence.',
  intuition: 'Sort a copy of each range, then check that every neighbouring gap equals the first gap.',
  approaches: [
    { name: 'Sort each range', intuition: 'Copy each range, sort it, and check that all neighbouring gaps are equal.', time: 'O(m * k log k)', space: 'O(k)' },
  ],
}

export default function Problem1630Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>A sequence can be rearranged into an arithmetic sequence exactly when, once sorted, all neighbouring gaps are equal.</p>
      <p>The original array is never reordered: each query sorts only its own copy of the slice.</p>
    </>}
  />
}
