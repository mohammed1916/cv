import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  number: '1641',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Integer n from 1 to 50 (string length)',
  url: 'https://leetcode.com/problems/count-sorted-vowel-strings/',
  question: "Count sorted strings of a given length built from five vowels.",
  approaches: [
    { name: "Length-by-length DP", intuition: "Extend strings one position at a time, keeping counts per last vowel.", time: "O(n * 5)", space: "O(5)" },
    { name: "Stars and bars", intuition: "Choose the separators with a binomial coefficient.", time: "O(1)", space: "O(1)" },
  ],
}

export default function Problem1641Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>A sorted string is decided by its last vowel. Ending at vowel v means the previous letter is any vowel up to v.</p>
      <p>So each column of the next row is the running sum of the current row up to that vowel.</p>
    </>}
  />
}
