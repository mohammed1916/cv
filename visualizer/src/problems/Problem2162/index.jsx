import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '2162',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with startAt, moveCost, pushCost and targetSeconds',
  url: 'https://leetcode.com/problems/minimum-cost-to-set-cooking-time/',
  complexity: 'O(100) candidates, each with at most four digits; O(1) time and space.',
  question: "Find the lowest cost of entering digits on a microwave so that the display shows a given cooking time.",
  approaches: [
    { name: "Try every valid minutes and seconds pair", intuition: "Each target time has a small set of minute and second pairs that produce it; compare the digit cost of each.", time: "O(1)", space: "O(1)" },
  ],
  // Authored teaching inputs, not copied from the problem statement.
  examples: [
    { label: 'Ninety seconds', input: JSON.stringify(edgeExamples.seconds90) },
    { label: 'Seconds above 59', input: JSON.stringify(edgeExamples.seconds119) },
    { label: 'Leading zeros are not typed', input: JSON.stringify(edgeExamples.leadingZero) },
    { label: 'Repeated digits', input: JSON.stringify(edgeExamples.repeated) },
    { label: 'One second', input: JSON.stringify(edgeExamples.tiny) },
    { label: 'Largest target time', input: JSON.stringify(edgeExamples.large) },
  ],
}

export default function Problem2162Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ step }) => (
        <RecordStateTable label="Ways to show the target time" columns={['minutes', 'seconds', 'digits', 'cost']} rows={step.rows} activeRow={step.rows.length - 1} />
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
