import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/unique-substrings-in-wraparound-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem467Scene from './Problem467Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '467',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String s (lowercase letters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for one pass with 26 slots. Space is O(1) because there are always 26 slots.',
  question: 'Count the distinct non-empty substrings of s that also appear in the infinite wraparound alphabet "...zabc...", where each letter follows the previous one (z is followed by a).',
  approaches: [
    { name: 'Best run per ending letter', intuition: 'Every distinct wrap-run is determined by its last letter and length. Keep the longest run ending with each letter, then add those 26 maxima.', time: 'O(n)', space: 'O(1)' },
  ],
}

function Problem467Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem467Scene run={run} step={step} />} />
}

export default withProblemStory(Problem467Visualizer, storyGuide);
