import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1716',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Integer n of days, from 1 to 1000',
  url: 'https://leetcode.com/problems/calculate-money-in-leetcode-bank/',
  question: "Calculate the total money saved in a bank over n days when the daily deposit grows by one each day and resets each Monday.",
  intuition: 'Each week is a staircase that starts at the week number. Adding the days one by one gives the total, and Monday restarts the staircase one level higher.',
  approaches: [
    { name: "Simulate day by day", intuition: "Add each day's deposit, resetting the base each Monday.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1716Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Within a week the deposits rise by one each day. Each new week starts one higher than the Monday before.</p>
      <p>So day i deposits the week number plus the weekday offset plus one, and the total is their sum.</p>
    </>}
  />
}
