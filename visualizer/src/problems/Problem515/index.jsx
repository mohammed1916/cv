import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/find-largest-value-each-row.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindLargestValueEachRowScene from './FindLargestValueEachRowScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '515',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Heap-indexed array (JSON; children of index i at 2i+1 and 2i+2, null = no node)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  intuition: 'We process one row at a time and repeat until the queue runs empty, keeping the largest value of each row; the stored maxima are the answer.',
  complexity: 'Time is O(n) for n array entries, since each node is dequeued once. Space is O(w) for the widest queue, which is O(n) in the worst case.',
  question: 'Given a binary tree, return the largest value in each row, from the top row down.',
  approaches: [
    { name: 'Level-order BFS', intuition: 'Process the queue one row at a time. The row size is fixed when the row starts, so the children added during the row belong to the next row.', time: 'O(n)', space: 'O(w)' },
    { name: 'Depth-first walk with a per-depth array', intuition: 'Carry the depth down the recursion and keep one maximum per depth. It visits the same nodes in a different order.', time: 'O(n)', space: 'O(h)' },
  ],
}

function FindLargestValueEachRowVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Initialize each level maximum from an actual value or negative infinity so all-negative levels are handled."}</p>} renderVisual={({ run, step }) => <FindLargestValueEachRowScene run={run} step={step} />} />
}

export default FindLargestValueEachRowVisualizer;
