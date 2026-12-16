import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--205.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IsomorphicStringsScene from './IsomorphicStringsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '205',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 's on line 1, t on line 2 (equal lengths, visual limit 60)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.s}\n${example.t}` })),
  complexity: 'Time is O(n) for strings of length n, with one pass and hash-map lookups. Space is O(k), where k is the number of distinct characters (at most the alphabet size).',
  question: 'Given two strings s and t of equal length, decide whether the characters of s can be replaced one-for-one, consistently, to produce t.',
  approaches: [
    { name: 'Two maps checked in one pass', intuition: 'Record s-to-t and t-to-s as you go. Any position that contradicts an earlier mapping in either direction means the answer is false.', time: 'O(n)', space: 'O(k)' },
    { name: 'Pairwise comparison', intuition: 'Compare every pair of positions: the same letter in s must mean the same letter in t. Simple to state, but O(n^2) time.', time: 'O(n^2)', space: 'O(1)' },
  ],
}

function IsomorphicStringsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IsomorphicStringsScene run={run} step={step} />} />
}

export default withProblemStory(IsomorphicStringsVisualizer, storyGuide);
