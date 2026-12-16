import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2122',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer array of even length as JSON',
  url: 'https://leetcode.com/problems/recover-the-original-array/',
  complexity: 'O(n^2 log n) worst case with up to n candidates and a map pass each; O(n) extra space per attempt.',
  question: "Recover an original array from a combined list of lower and higher values that were made by adding and subtracting a shared offset.",
  approaches: [
    { name: "Try each candidate offset", intuition: "The smallest value must be a lower element, so try each remaining value as its partner, derive the offset, and check that the rest pairs up.", time: "O(n^2 log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Failed first candidate', input: '[1,2,3,5,6,7]' },
    { label: 'Repeated values', input: '[1,1,3,3]' },
    { label: 'Unsorted input', input: '[9,3,7,5]' },
    { label: 'Two observations', input: '[4,6]' },
    { label: 'Odd gap skipped', input: '[1,2,3,4]' },
    { label: 'Zero gap skipped', input: '[5,5,7,7]' },
  ],
}

export default function Problem2122Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ step }) => (
        <>
          <IndexedSequence label="Sorted numbers (l = lowest unused)" length={step.sorted.length} valueAt={i => step.sorted[i]} active={step.l} roleAt={i => (i === step.candidate ? 'candidate' : i === step.l ? 'l' : '')} />
          <RecordStateTable label="Candidate k values" columns={['k', 'outcome']} rows={step.tries} />
          {step.result && <p>Original: {step.result.join(', ')}</p>}
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
