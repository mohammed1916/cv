import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/total-hamming-distance.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TotalHammingScene from './TotalHammingScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '477',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of integers from 0 to 10^9)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(32 × n), one pass per bit column. Space is O(n) for the column flags shown in the scene.',
  question: 'Given an array of non-negative integers, return the sum of Hamming distances over every pair of numbers.',
  approaches: [
    { name: 'Count bit columns', intuition: 'For each bit position, every one-zero pair differs there. Add ones × zeros over all positions.', time: 'O(32 × n)', space: 'O(1)' },
    { name: 'Pairwise comparison', intuition: 'Compare every pair with XOR and count the bits. Correct but quadratic, so it is only a check.', time: 'O(n² × 32)', space: 'O(1)' },
  ],
}

function TotalHammingVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TotalHammingScene run={run} step={step} />} />
}

export default withProblemStory(TotalHammingVisualizer, storyGuide);
