import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/combination-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CombinationSumScene from './Problem39Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '39',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Candidates array, then target (e.g. [2,3,6], 7)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${JSON.stringify(example.candidates)}, ${example.target}` })),
  complexity: 'Time is exponential in the target and candidate count, roughly O(N^(T/M)) for N candidates, target T and smallest candidate M. Space is O(T/M) for the recursion depth plus the output.',
  question: 'Given distinct positive candidates and a target, list every distinct combination whose values sum to the target, where a candidate may be reused any number of times.',
  approaches: [
    { name: 'Backtracking with reuse', intuition: 'Sort the candidates. At each index, either include the candidate again (same index) or move past it. Record a path when the total hits the target and stop when it overshoots.', time: 'Exponential in the output size', space: 'O(T/M) recursion depth' },
  ],
}

function CombinationSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CombinationSumScene run={run} step={step} />} />
}

export default withProblemStory(CombinationSumVisualizer, storyGuide);
