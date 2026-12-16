import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/ipo.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IPOScene from './IPOScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '502',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with k, w, profits and capital',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ k: example.k, w: example.w, profits: example.profits, capital: example.capital }),
  })),
  complexity: 'Time is O(n log n + k log n) with a binary heap: one sort, then at most k pops and n pushes. Space is O(n). This visual keeps the pool as a sorted array and re-sorts it on each admit, so an admit costs O(p log p) for pool size p.',
  intuition: 'We pick the most profitable affordable project and repeat until we have made k picks or nothing is affordable.',
  question: 'You may start up to k projects. Each needs a minimum capital and adds a profit. Starting with capital w, choose projects one at a time so the final capital is as large as possible.',
  approaches: [
    { name: 'Greedy with a max-heap of affordable profits', intuition: 'Sort projects by capital. Each round, move every affordable project into a max-heap of profits and take the largest. Taking the largest affordable profit never blocks a better later choice.', time: 'O(n log n + k log n)', space: 'O(n)' },
  ],
}

function IPOVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IPOScene run={run} step={step} />} />
}

export default withProblemStory(IPOVisualizer, storyGuide);
