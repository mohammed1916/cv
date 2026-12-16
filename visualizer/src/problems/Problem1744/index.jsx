import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1744',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with candies (count per type) and queries ([type, day, cap] triples)',
  url: 'https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/',
  question: "For each query, answer whether you can eat a favourite candy on a favourite day while eating at most a daily cap.",
  approaches: [
    { name: "Prefix sums and range check", intuition: "Prefix sums give the candies before each type, and a range check decides each query.", time: "O(n + q)", space: "O(n)" },
  ],
}

export default function Problem1744Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Candies are eaten in the order of their types. Your favourite type occupies a fixed range of candy numbers.</p>
      <p>By day d you have eaten between d+1 and (d+1)×cap candies. The two ranges must overlap, which gives two simple checks.</p>
    </>}
  />
}
