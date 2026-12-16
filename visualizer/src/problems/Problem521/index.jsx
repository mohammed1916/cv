import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-uncommon-subsequence-i.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestUncommonSubsequenceIScene from './LongestUncommonSubsequenceIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '521',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two strings as a JSON array',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify([example.a, example.b]) })),
  intuition: 'Equal strings share every subsequence, so the answer is -1. Otherwise the longer string cannot fit inside the other, so its length is the answer.',
  complexity: 'Time is O(n + m) to compare the two strings. Space is O(1).',
  question: 'Given two strings, return the length of their longest uncommon subsequence, or -1 if none exists.',
  approaches: [
    { name: 'Compare the strings', intuition: 'Identical strings have no uncommon subsequence. Otherwise the longer string cannot be inside the shorter one, so its length is the answer.', time: 'O(n + m)', space: 'O(1)' },
  ],
}

function LongestUncommonSubsequenceIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LongestUncommonSubsequenceIScene run={run} step={step} />} />
}

export default withProblemStory(LongestUncommonSubsequenceIVisualizer, storyGuide);
