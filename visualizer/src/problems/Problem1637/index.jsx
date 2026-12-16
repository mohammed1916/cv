import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1637',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with points: a list of [x, y] pairs',
  url: 'https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/',
  question: "Find the widest vertical strip between two points' x-values that contains no point inside it.",
  intuition: "Only the x values matter. After sorting them, the widest empty strip is the largest gap between two neighbours.",
  approaches: [
    { name: "Sort x and take gaps", intuition: "Sort the distinct x-values and take the largest gap between neighbours.", time: "O(n log n)", space: "O(n)" },
  ],
}

export default function Problem1637Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Only the x coordinates matter for vertical areas. The y values can be anything.</p>
      <p>After sorting the x values, the widest empty strip is the largest difference between two neighbours.</p>
    </>}
  />
}
