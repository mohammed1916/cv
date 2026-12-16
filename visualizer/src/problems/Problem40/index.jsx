import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/combination-sum-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CombinationSumIIScene from './Problem40Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '40',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Candidates array, then target (e.g. [2,2,3], 5)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${JSON.stringify(example.candidates)}, ${example.target}` })),
  complexity: 'Time is exponential in the worst case, bounded by the number of distinct subsets. Sorting costs O(N log N). Space is O(N) for the recursion depth plus the output.',
  question: 'Given candidates that may repeat, list every distinct combination whose values sum to the target, where each candidate index may be used at most once.',
  approaches: [
    { name: 'Sorted backtracking with duplicate skipping', intuition: 'Sort, then include or exclude each index. After excluding an index, skip every equal value that follows so no combination is emitted twice.', time: 'Exponential in the worst case', space: 'O(N) recursion depth' },
  ],
}

function CombinationSumIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CombinationSumIIScene run={run} step={step} />} />
}

export default withProblemStory(CombinationSumIIVisualizer, storyGuide);
