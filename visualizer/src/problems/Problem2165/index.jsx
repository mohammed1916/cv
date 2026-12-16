import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2165',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer (may be negative, up to 12 digits)',
  url: 'https://leetcode.com/problems/smallest-value-of-the-rearranged-number/',
  complexity: 'O(d log d) time for d digits (a sort of the digits); O(d) space.',
  question: "Rearrange the digits of an integer into the smallest value, without leading zeros.",
  approaches: [
    { name: "Sort with the zero placed first non-zero", intuition: "For a positive number, put the smallest non-zero digit first and the rest ascending; for a negative number, sort descending.", time: "O(d log d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Positive with zeros', input: '3091' },
    { label: 'Negative', input: '-4520' },
    { label: 'Zero', input: '0' },
    { label: 'All digits equal', input: '5555' },
    { label: 'Largest 12-digit value', input: '999999999999' },
    { label: 'Negative with zeros', input: '-100000000001' },
  ],
}

export default function Problem2165Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ step }) => (
        <IndexedSequence label="Digits of the rearranged number" length={step.digits.length} valueAt={i => step.digits[i]} active={step.lead ?? -1} roleAt={i => (i === step.lead ? 'lead' : '')} />
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
