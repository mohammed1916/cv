import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, complexity } from './algorithm.js'
import { learningExamples } from './learningSteps.js'
import storyGuide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1696',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples: learningExamples.map(({ label, input }) => ({ label, input })),
  complexity,
  inputLabel: 'Object with nums and k (window size, at least 1)',
  url: 'https://leetcode.com/problems/jump-game-vi/',
  question: "Start at the first index and jump up to k steps forward to reach the last index, maximising the total score.",
  intuition: 'Each position takes its own value plus the best score among the previous k positions. A deque keeps that window maximum in order, so each index is handled once.',
  approaches: [
    { name: "Monotonic deque DP", intuition: "Keep the best recent scores in a deque with the largest score at the front.", time: "O(n)", space: "O(k)" },
  ],
}

export default function Problem1696Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyGuide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Position i can be reached from any of the previous k positions, so its best score needs the maximum over that window.</p>
      <p>A deque keeps the window maximum: it holds candidates in decreasing score order, and the front expires when it leaves the window.</p>
    </>}
  />
}
