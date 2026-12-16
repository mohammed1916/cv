import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import TripleView from './TripleView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2177',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A non-negative integer, e.g. 33',
  url: 'https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/',
  complexity: 'O(1) time and O(1) space. The visualization accepts totals up to 1,000,000.',
  question: "Find three consecutive integers that add up to a given number, or return an empty list if none exist.",
  approaches: [
    { name: "Middle value is the sum divided by three", intuition: "Three consecutive integers sum to three times the middle one, so the number must be divisible by three and the middle is num / 3.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Multiple of 3', input: '33' },
    { label: 'Not a multiple', input: '4' },
    { label: 'Around zero', input: '0' },
    { label: 'Smallest positive', input: '1' },
    { label: 'Smallest multiple of three', input: '3' },
    { label: 'Largest multiple of three', input: '999999' },
    { label: 'Largest allowed, not a multiple', input: '1000000' },
  ],
}

export default function Problem2177Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <TripleView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
