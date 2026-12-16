import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/patching-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PatchingArrayScene from './PatchingArrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '330',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with sorted nums and target n',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, n: example.n }) })),
  complexity: 'Time is O(m + log n) for m sorted numbers, because the covered prefix at least doubles on every patch. Space is O(1) beyond the input.',
  question: 'Given a sorted list of positive integers and a bound n, add the fewest new positive integers so that every whole number from 1 through n is a sum of some subset of the list.',
  approaches: [
    { name: 'Greedy coverage with a smallest-missing value', intuition: 'Keep miss, the smallest value not yet reachable. Use the next number when it is at most miss; otherwise add miss itself, which doubles coverage.', time: 'O(m + log n)', space: 'O(1)' },
  ],
}

function PatchingArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PatchingArrayScene run={run} step={step} />} />
}

export default withProblemStory(PatchingArrayVisualizer, storyGuide);
