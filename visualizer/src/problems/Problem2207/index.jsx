import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SubseqView from './SubseqView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2207',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with text and a two-letter pattern, e.g. {"text":"qmqtr","pattern":"qt"}',
  url: 'https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/',
  complexity: 'O(n) time and O(1) extra space. The page caps the text at 12 letters.',
  question: "Add one character to a text so that the number of times a two-letter pattern appears as a subsequence is as large as possible.",
  approaches: [
    { name: "Compare the two insertion options", intuition: "Adding the first pattern letter at the start or the second at the end gives the most new subsequences, so count both options and keep the larger.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Gap between pair letters', input: '{"text":"tkaxbtb","pattern":"ab"}' },
    { label: 'Repeated first letter', input: '{"text":"zzmzm","pattern":"zm"}' },
    { label: 'Same letter pattern', input: '{"text":"kpk","pattern":"kk"}' },
    { label: 'Single letter text', input: '{"text":"k","pattern":"kk"}' },
    { label: 'Pattern letters absent', input: '{"text":"pqrst","pattern":"ab"}' },
    { label: 'Longest allowed: 12 letters', input: '{"text":"hgfedcbahgfe","pattern":"ed"}' },
  ],
}

export default function Problem2207Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <SubseqView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
