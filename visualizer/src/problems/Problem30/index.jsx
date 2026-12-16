import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/substring-concatenation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SubstringConcatenationScene from './SubstringConcatenationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '30',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON: {"s": "...", "words": ["...", ...]}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ s: example.s, words: example.words }),
  })),
  complexity: 'Time is O(|s| × k × wlen) in the worst case, where k is the word count and wlen the word length; a frequency table makes each rejection early. Space is O(k) for the counts plus the output.',
  intuition: 'Every word has the same length, so a candidate window is just k consecutive slices. Count the slices as you read them and reject a window at the first slice that is not a word or is used too often.',
  question: 'Given a string s and a list of words that all share one length, return every start index where a window of s is exactly a concatenation of all the words, in any order.',
  approaches: [
    { name: 'Window with word counts', intuition: 'Test each start index with a fixed-size window. Slice it into word-sized pieces and stop as soon as a piece is unknown or appears too often.', time: 'O(|s| × k × wlen)', space: 'O(k)' },
  ],
}

function SubstringConcatenationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SubstringConcatenationScene run={run} step={step} />} />
}

export default withProblemStory(SubstringConcatenationVisualizer, storyGuide);
