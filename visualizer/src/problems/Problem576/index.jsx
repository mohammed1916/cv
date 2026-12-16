import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/out-of-boundary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import OutOfBoundaryScene from './OutOfBoundaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '576',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object: m, n, maxMove, startRow, startColumn',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ m: example.m, n: example.n, maxMove: example.maxMove, startRow: example.startRow, startColumn: example.startCol }),
  })),
  complexity: 'Time is O(m × n × maxMove) states, each doing four moves. Space is O(m × n × maxMove) for the memo plus the recursion depth.',
  question: 'Count the ways to move a ball out of an m × n grid in at most maxMove steps, moving one cell in any of four directions per step. Return the count modulo 1000000007.',
  approaches: [
    { name: 'Memoised recursion on (row, column, moves)', intuition: 'Each state counts the exits reachable with the moves left. Store each state once and reuse it.', time: 'O(m × n × maxMove)', space: 'O(m × n × maxMove)' },
  ],
}

function OutOfBoundaryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <OutOfBoundaryScene run={run} step={step} />} />
}

export default withProblemStory(OutOfBoundaryVisualizer, storyGuide);
