import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import NumberGridView from './NumberGridView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2180',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A positive integer, e.g. 19',
  url: 'https://leetcode.com/problems/count-integers-with-even-digit-sum/',
  complexity: 'O(num log num) time for the digit sums. The visualization caps num at 80.',
  question: "Count the integers from 1 to a given number whose digit sum is even.",
  approaches: [
    { name: "Direct count", intuition: "Walk every integer, add its digits, and count the even sums.", time: "O(num * log num)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two digit range', input: '19' },
    { label: 'Small', input: '9' },
    { label: 'Just past nine', input: '10' },
    { label: 'Smallest input', input: '1' },
    { label: 'Largest allowed value', input: '80' },
    { label: 'Long run: up to 79', input: '79' },
  ],
}

export default function Problem2180Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <NumberGridView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
