import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1705',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with apples and days: equal-length arrays (apples[i] grow on day i and rot after days[i] days)',
  url: 'https://leetcode.com/problems/maximum-number-of-eaten-apples/',
  question: "Apples grow each day and expire; you can eat at most one apple per day. Find the most apples you can eat.",
  approaches: [
    { name: "Min-heap by expiry", intuition: "Each day add new apples to a heap keyed by expiry, eat the one expiring soonest, and drop expired ones.", time: "O(n log n)", space: "O(n)" },
  ],
}

export default function Problem1705Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Eating the apple that rots soonest never wastes anything, so each day the earliest-rotting fresh batch is eaten.</p>
      <p>Batches that have rotted are dropped first, so the top of the heap is always an apple that is still fresh.</p>
    </>}
  />
}
