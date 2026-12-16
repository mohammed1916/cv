import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/beautiful-arrangement.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BeautifulArrangementScene from './BeautifulArrangementScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '526',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (integer, visual range 1–8)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is at most n! in the worst case, pruned by the divisibility test. Space is O(n) for the recursion path and used-value set.',
  question: 'Count the permutations of 1..n in which every position i and the value placed there divide one another.',
  approaches: [
    { name: 'Backtracking by position', intuition: 'Fill positions left to right. At each position, try only unused values that divide or are divisible by the position, and undo the choice after recursing.', time: 'O(k^n) with pruning, where k is the number of allowed values per position', space: 'O(n)' },
  ],
}

function BeautifulArrangementVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BeautifulArrangementScene run={run} step={step} />} />
}

export default withProblemStory(BeautifulArrangementVisualizer, storyGuide);
