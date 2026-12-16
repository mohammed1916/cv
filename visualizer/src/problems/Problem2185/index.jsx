import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import WordListView from './WordListView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2185',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with words and pref, e.g. {"words":["bake","bat"],"pref":"ba"}',
  url: 'https://leetcode.com/problems/counting-words-with-a-given-prefix/',
  complexity: 'O(n * m) time, where m is the prefix length, and O(1) extra space. The visualization caps words at 10 and length at 12.',
  question: "Count the words that start with a given prefix.",
  approaches: [
    { name: "Prefix check", intuition: "Test each word's beginning against the prefix.", time: "O(total length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Prefix longer than a word', input: '{"words":["ab","abc"],"pref":"abc"}' },
    { label: 'Fragment inside a word', input: '{"words":["xcat","cat","catalog"],"pref":"cat"}' },
    { label: 'Duplicate words count twice', input: '{"words":["ab","ab","ac"],"pref":"ab"}' },
    { label: 'Single word', input: '{"words":["cat"],"pref":"ca"}' },
    { label: 'No word starts with the prefix', input: '{"words":["win","loops"],"pref":"code"}' },
    { label: 'Every word matches a one-letter prefix', input: '{"words":["pay","pact","pun"],"pref":"p"}' },
  ],
}

export default function Problem2185Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <WordListView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
