import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/majority-element-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MajorityElementIiScene from './MajorityElementIiScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '229',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array of integers (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n): one voting pass plus a verification count for at most two candidates. Space is O(1) beyond the output.',
  question: 'Given an integer array, return every value that occurs more than a third of the time.',
  approaches: [
    { name: 'Boyer-Moore with two candidates', intuition: 'At most two values can exceed n/3 occurrences. Keep two candidate slots with vote counts, then count each surviving candidate to confirm it.', time: 'O(n)', space: 'O(1)' },
  ],
};

function MajorityElementIiVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <MajorityElementIiScene run={run} step={step} />} />;
}

export default withProblemStory(MajorityElementIiVisualizer, storyGuide);
