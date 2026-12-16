import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2135',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with startWords and targetWords',
  url: 'https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/',
  complexity: 'O(total length) time with a set of start masks; O(number of start words) space.',
  question: "Count the target words that can be made from some start word by adding one new letter and rearranging the letters.",
  approaches: [
    { name: "Letter bitmask and set lookup", intuition: "Store each word as a 26-bit letter mask; a target matches when removing one of its letters gives a start mask.", time: "O(n * 26 + m * 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Single letter added', input: '{"startWords":["q"],"targetWords":["qz"]}' },
    { label: 'Same length, nothing added', input: '{"startWords":["ba"],"targetWords":["ab"]}' },
    { label: 'Two starts, one target', input: '{"startWords":["ab","ac"],"targetWords":["abc"]}' },
    { label: 'Rearranged start', input: '{"startWords":["dca"],"targetWords":["abcd"]}' },
    { label: 'Mixed targets', input: '{"startWords":["ab","cd"],"targetWords":["abc","cdb","ab","xyz"]}' },
    { label: 'Full alphabet target', input: '{"startWords":["abcdefghijklmnopqrstuvwxy"],"targetWords":["abcdefghijklmnopqrstuvwxyz"]}' },
  ],
}

export default function Problem2135Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ step }) => (
        <>
          <RecordStateTable label="Target words: letter removed and outcome" columns={['target', 'removing', 'result']} rows={step.rows} activeRow={step.current} />
          <p>Obtained so far: {step.count}</p>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
