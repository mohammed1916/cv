import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2160',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Four-digit number (1000 to 9999)',
  url: 'https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/',
  complexity: 'O(1) time for four digits; the sort is constant-sized.',
  question: "Split the four digits of a number into two new numbers using each digit once, so that the sum of the two numbers is as small as possible.",
  approaches: [
    { name: "Sort and interleave", intuition: "Sort the four digits and alternate them between the two numbers, so the two smallest digits become the tens digits.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Repeated digit', input: '4441' },
    { label: 'Zero present', input: '7306' },
    { label: 'Smallest number', input: '1000' },
    { label: 'All digits equal', input: '2222' },
    { label: 'Largest number', input: '9999' },
    { label: 'Descending digits', input: '9753' },
  ],
}

export default function Problem2160Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ step }) => (
        <>
          <IndexedSequence label="Sorted digits (number one takes positions 0 and 2, number two takes 1 and 3)" length={step.digits.length} valueAt={i => step.digits[i]} active={-1} roleAt={i => (i === 0 || i === 2 ? 'number one' : 'number two')} />
          <p>Number one: {step.new1.join('') || '–'} · number two: {step.new2.join('') || '–'} · total: {step.total ?? '–'}</p>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
