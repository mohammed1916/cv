import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PairView from './PairView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2169',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Two non-negative integers as JSON, e.g. [5,4]',
  url: 'https://leetcode.com/problems/count-operations-to-obtain-zero/',
  complexity: 'Each operation removes one copy of the smaller value, so the loop runs as many times as the Euclid-style subtraction chain. The visualization caps values at 60.',
  question: "Count how many subtract operations it takes to reduce two numbers to zero, where each step subtracts the smaller number from the larger.",
  approaches: [
    { name: "Simulation", intuition: "Repeat the subtraction step and count each one until one value is zero.", time: "O(answer)", space: "O(1)" },
    { name: "Division shortcut", intuition: "Replace the repeated subtraction with one division to skip the repeated steps at once.", time: "O(log min)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '[5,4]' },
    { label: 'Small pair', input: '[2,3]' },
    { label: 'Equal', input: '[10,10]' },
    { label: 'Both zero', input: '[0,0]' },
    { label: 'Equal values', input: '[7,7]' },
    { label: 'Largest values', input: '[60,1]' },
    { label: 'Largest pair, reversed', input: '[1,60]' },
  ],
}

export default function Problem2169Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <PairView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
