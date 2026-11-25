import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-substring-k-repeating.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem395Scene from './Problem395Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '395',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String and k, as s,k (for example aaab,3)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.s},${example.k}` })),
  complexity: 'Time is O(n × d) for length n and recursion depth d, since each level counts characters once. Space is O(n + d) for the recursion and counts.',
  question: 'Given a string s and an integer k, find the length of the longest substring in which every character appears at least k times.',
  approaches: [
    { name: 'Split at rare characters', intuition: 'A character that appears fewer than k times cannot be inside any valid substring, so split there and solve each piece recursively.', time: 'O(n × d)', space: 'O(n + d)' },
  ],
}

function Problem395Visualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <Problem395Scene run={run} step={step} />} />
}

export default withProblemStory(Problem395Visualizer, storyGuide);
