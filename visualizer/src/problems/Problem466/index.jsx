import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/count-the-repetitions.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem466Scene from './Problem466Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '466',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 's1,n1,s2,n2 (comma-separated)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${example.s1},${example.n1},${example.s2},${example.n2}`,
  })),
  complexity: 'Time is O(|s2| × |s1| + n1) for the table build and the walk. Space is O(|s2|) for the table.',
  question: 'Given a block s1 repeated n1 times and a block s2 repeated n2 times, find the largest M such that the s2 repetition, repeated M times, can be read as a subsequence of the s1 repetition.',
  approaches: [
    { name: 'Table over s2 positions', intuition: 'For each pointer position in s2, precompute how one copy of s1 completes copies of s2 and where the pointer lands. Then walk the n1 copies through the table in O(1) each.', time: 'O(|s2|·|s1| + n1)', space: 'O(|s2|)' },
  ],
}

function Problem466Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem466Scene run={run} step={step} />} />
}

export default withProblemStory(Problem466Visualizer, storyGuide);
