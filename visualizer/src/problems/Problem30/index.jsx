import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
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
  question: 'Given a string s and a list of words that all share one length, return every start index where a window of s is exactly a concatenation of all the words, in any order.',
  approaches: [
    { name: 'Window with word counts', intuition: 'Test each start index with a fixed-size window. Slice it into word-sized pieces and stop as soon as a piece is unknown or appears too often.', time: 'O(|s| × k × wlen)', space: 'O(k)' },
  ],
}

function SubstringConcatenationVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <SubstringConcatenationScene run={run} step={step} />} />
}

export default withProblemStory(SubstringConcatenationVisualizer, storyGuide);
