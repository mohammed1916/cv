import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import StackView from './StackView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2197',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of positive integers, e.g. [2,3,6]',
  url: 'https://leetcode.com/problems/replace-non-coprime-numbers-in-array/',
  complexity: 'O(n log V) time with the gcd step and O(n) space for the stack. The page caps the length at 10 and values at 60.',
  question: "Repeatedly replace adjacent numbers that share a factor with their least common multiple until no such pair remains.",
  approaches: [
    { name: "Stack with gcd merge", intuition: "Scan left to right; the incoming value merges with the stack top while their gcd is greater than one, then pushes the merged value.", time: "O(n log V)", space: "O(n)" },
  ],
  examples: [
    { label: 'Single value', input: '[7]' },
    { label: 'Coprime neighbors', input: '[5,8,9]' },
    { label: 'Ones stay', input: '[1,1,6]' },
    { label: 'Repeated value', input: '[4,4,4]' },
    { label: 'Cascading merge', input: '[2,3,6]' },
    { label: 'Non-adjacent equal', input: '[4,3,4]' },
  ],
}

export default function Problem2197Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <StackView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
