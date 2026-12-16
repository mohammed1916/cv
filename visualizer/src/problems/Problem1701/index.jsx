import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1701',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of [arrival, time] pairs in arrival order',
  url: 'https://leetcode.com/problems/average-waiting-time/',
  question: "Compute the average waiting time for customers who arrive and wait for a chef to cook their order.",
  intuition: 'Treat the chef as one clock. Each order starts at the later of the clock and its arrival, and a late finish pushes every later order back.',
  approaches: [
    { name: "Simulation of the chef", intuition: "Track when the chef is free; each customer starts at the later of their arrival and the chef's free time.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1701Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Each order starts when the chef is free or when it arrives, whichever is later. Waiting runs from arrival to finish.</p>
      <p>Because the chef handles one order at a time, a late-finishing order pushes every later order back.</p>
    </>}
  />
}
