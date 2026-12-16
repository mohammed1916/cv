import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import WindowView from './WindowView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2168',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Digit string, e.g. 1212',
  url: 'https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/',
  complexity: 'O(n^2) windows with a constant-size digit check each. The visualization caps the string at 12 digits.',
  question: "Count distinct substrings where every digit that appears has the same frequency.",
  approaches: [
    { name: "Enumerate substrings with a hash set", intuition: "Check the digit counts of every substring and store each qualifying one in a set to remove duplicates.", time: "O(n^2 * 10)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Alternating', input: '1212' },
    { label: 'Mixed run', input: '12321' },
    { label: 'Repeated digit', input: '1111' },
    { label: 'Single digit', input: '7' },
    { label: 'Repeated digit', input: '11' },
    { label: 'Twelve distinct digits', input: '123456789012' },
    { label: 'Long run: 12 digits', input: '738497523775' },
  ],
}

export default function Problem2168Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <WindowView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
