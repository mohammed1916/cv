import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MappingView from './MappingView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '2191',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with mapping and nums, e.g. {"mapping":[8,3,4,0,2,1,3,5,7,6],"nums":[991,338,38]}',
  url: 'https://leetcode.com/problems/sort-the-jumbled-numbers/',
  complexity: 'O(n * d + n log n) time for n numbers with d digits each, and O(n) extra space. The page caps the list at 8 numbers below 100000.',
  question: "Sort numbers by their value after each digit is replaced by a mapping digit, keeping equal mapped values in their original order.",
  approaches: [
    { name: "Mapped key with stable sort", intuition: "Compute each number's mapped value digit by digit and sort by that key.", time: "O(n * d + n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Identity mapping', input: JSON.stringify(edgeExamples.identity) },
    { label: 'Zero maps to one', input: JSON.stringify(edgeExamples.zeroDigit) },
    { label: 'Equal mapped values', input: JSON.stringify(edgeExamples.equalMapped) },
    { label: 'Repeated values', input: JSON.stringify(edgeExamples.repeated) },
    { label: 'Leading mapped zero', input: JSON.stringify(edgeExamples.leadingZero) },
    { label: 'Largest value', input: JSON.stringify(edgeExamples.single) },
  ],
}

export default function Problem2191Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <MappingView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
