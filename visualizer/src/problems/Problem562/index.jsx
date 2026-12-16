import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-line.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestLineScene from './LongestLineScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '562',
  intuition: "We scan each cell and extend four line runs from it, and we repeat this until every cell has been scanned.",
  parse: parseInput,
  build: matrix => assertWorkspaceRun(algorithm, buildTrace(matrix)),
  inputLabel: 'JSON 2D array of 0 and 1 values',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.matrix) })),
  complexity: 'Time is O(m × n): each cell is handled once with constant work. Space is O(m × n) for the four run tables (the visual shows the tables at small sizes).',
  question: 'In a binary matrix, find the length of the longest line of consecutive ones, where the line can be horizontal, vertical, diagonal, or anti-diagonal.',
  approaches: [
    { name: 'Four-direction dynamic programming', intuition: 'Each cell with a 1 extends the run that ends at its left, top, top-left, or top-right neighbour, and the best run is the maximum seen.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function LongestLineVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LongestLineScene run={run} step={step} />} />
}

export default withProblemStory(LongestLineVisualizer, storyGuide);
