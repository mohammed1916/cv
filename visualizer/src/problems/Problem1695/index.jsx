import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  number: '1695',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of positive integers',
  url: 'https://leetcode.com/problems/maximum-erasure-value/',
  question: "Choose one contiguous block whose values are all different. Its score is the block's sum; find the largest score.",
  approaches: [
    { name: "Sliding window with a set", intuition: "Extend the right end while values are unique; shrink from the left past a duplicate.", time: "O(n)", space: "O(n)" },
  ],
}

export default function Problem1695Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>The erased subarray must have distinct values, so it is a window [l, r] that is always valid.</p>
      <p>When a value repeats, l moves right until it is gone. The window sum is then compared with the best so far.</p>
    </>}
  />
}
