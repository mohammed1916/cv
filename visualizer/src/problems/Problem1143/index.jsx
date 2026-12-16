import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/lcs.js';
import LCSScene from './LCSScene';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, inputLabel, complexity, examples as sampleExamples, idea } from './algorithm';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '1143',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel,
  // Authored presets; the empty-word preset is dropped because the visual needs at least one letter per word.
  examples: [...sampleExamples, ...authoredExamples.filter(example => example.t1 && example.t2).map(example => ({ label: example.label, input: JSON.stringify([example.t1, example.t2]) }))],
  complexity,
  question: 'Given two words, find the length of the longest sequence of letters that appears in both in the same order.',
  intuition: idea,
  approaches: [
    { name: 'Two-dimensional DP table', intuition: 'Each cell stores the answer for two prefixes. A match extends the diagonal; otherwise keep the larger neighbour.', time: 'O(a × b)', space: 'O(a × b)' },
  ],
};

function LongestCommonSubsequenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LCSScene run={run} step={step} />} />;
}

export default withProblemStory(LongestCommonSubsequenceVisualizer, storyGuide);
