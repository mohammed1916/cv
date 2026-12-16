import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rotting-oranges.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RottingOrangesScene from './RottingOrangesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '994',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON grid of 0, 1 and 2 values',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.grid) })),
  complexity: 'Time is O(m × n), since each cell joins the queue at most once. Space is O(m × n) for the grid copy and the queue.',
  question: 'A grid holds empty cells, fresh oranges and rotten oranges. Each minute, a rotten orange turns its fresh neighbours rotten. Return the minutes until no fresh orange remains, or -1 if some fresh orange can never rot.',
  approaches: [
    { name: 'Multi-source BFS by minute', intuition: 'Start the queue with every rotten orange. Process one whole frontier per minute, so each layer of the queue is one minute of spreading.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function RottingOrangesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RottingOrangesScene run={run} step={step} />} />
}

export default withProblemStory(RottingOrangesVisualizer, storyGuide);
