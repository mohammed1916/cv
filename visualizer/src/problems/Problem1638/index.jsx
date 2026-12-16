import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  number: '1638',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with strings s and t (lowercase letters)',
  url: 'https://leetcode.com/problems/count-substrings-that-differ-by-one-character/',
  question: 'Count substring pairs of equal length, one from s and one from t, that differ in exactly one position.',
  intuition: 'Fix a start in each string and grow both substrings together. Track the mismatches, count the pairs with exactly one, and stop once a second mismatch appears.',
  approaches: [
    { name: 'Expand from each start pair', intuition: 'Pick each start pair, extend both substrings together, and stop after the second mismatch.', time: 'O(n * m * min(n, m))', space: 'O(1)' },
  ],
}

export default function Problem1638Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Each pair of start positions i and j defines a family of substrings, one per length.</p>
      <p>Growing the length keeps the number of mismatches or increases it. Stop once it passes one mismatch.</p>
    </>}
  />
}
