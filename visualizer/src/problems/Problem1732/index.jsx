import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1732',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of altitude gains',
  url: 'https://leetcode.com/problems/find-the-highest-altitude/',
  question: "Find the highest altitude reached while walking a route of altitude changes.",
  intuition: 'Add each change to a running altitude and keep the largest value reached, starting from the initial 0.',
  approaches: [
    { name: "Running prefix sum", intuition: "Add each change to a running altitude and keep the maximum.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1732Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>The altitude at any point is the running sum of the gains so far.</p>
      <p>The answer is the largest running sum, and the starting altitude 0 is included.</p>
    </>}
  />
}
