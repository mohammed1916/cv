import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import LetterView from './LetterView'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import storyguide from './storyGuide.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2182',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with s and limit, e.g. {"s":"aabb","limit":2}',
  url: 'https://leetcode.com/problems/construct-string-with-repeat-limit/',
  complexity: 'O(n + 26) time and O(26) extra space for the letter counts. The visualization caps s at 24 letters and limit at 6.',
  question: "Build the lexicographically largest string in which no letter appears more than a given limit times in a row.",
  approaches: [
    { name: "Greedy with a fallback letter", intuition: "Write the largest letter up to the limit; if more of it remain, write one of the next smaller letter before continuing.", time: "O(n + 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two letters, limit two', input: '{"s":"aabb","limit":2}' },
    { label: 'Separator needed', input: '{"s":"eeeca","limit":2}' },
    { label: 'All distinct, limit one', input: '{"s":"zya","limit":1}' },
    { label: 'Single letter', input: '{"s":"zz","limit":2}' },
    { label: 'Limit one, separator missing', input: '{"s":"aaa","limit":1}' },
    { label: 'Largest string, limit six', input: '{"s":"zzzzyyyyxxxxwwwwvvvvuuuu","limit":6}' },
  ],
}

export default function Problem2182Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <LetterView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
