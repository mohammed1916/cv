import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PalindromeSwapView from './PalindromeSwapView'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2193',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Lowercase letters, e.g. aabb',
  url: 'https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/',
  complexity: 'O(n^2) time in the worst case for the match search and the swaps, and O(n) space. The page caps the string at 12 letters.',
  question: "Find the fewest adjacent swaps needed to turn a string into a palindrome.",
  approaches: [
    { name: "Greedy matching from the outside in", intuition: "For the leftmost character, find its matching character from the right, bring it to the far end by swaps, and continue inward.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two pairs', input: 'aabb' },
    { label: 'One odd letter', input: 'zyxzy' },
    { label: 'Already a palindrome', input: 'racecar' },
    { label: 'Single letter', input: 'a' },
    { label: 'Equal letters', input: 'aaaaaa' },
    { label: 'Longest allowed: 12 letters', input: 'mmxyzyxmmabc' },
  ],
}

export default function Problem2193Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <PalindromeSwapView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
