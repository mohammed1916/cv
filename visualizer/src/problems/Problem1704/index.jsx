import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  number: '1704',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON string of letters with even length',
  url: 'https://leetcode.com/problems/determine-if-string-halves-are-alike/',
  question: "Check whether the two halves of a string contain the same number of vowels.",
  intuition: 'Count the vowels on each side of the middle. Only the two totals matter, so equal totals mean the halves are alike.',
  approaches: [
    { name: "Count vowels in each half", intuition: "Scan each half and compare the vowel counts.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1704Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>The string is split exactly in half. Each half gets its own vowel count, and only the counts are compared.</p>
      <p>Vowels are counted in both cases, so capital letters count too.</p>
    </>}
  />
}
