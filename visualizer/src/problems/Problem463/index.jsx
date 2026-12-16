import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/island-perimeter.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem463Scene from './Problem463Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '463',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Grid as JSON rows of 0 and 1, e.g. [[0,1],[1,1]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.grid) })),
  complexity: 'Time is O(rows x cols) because every cell is visited once. Space is O(1). The step-by-step trace shows grids of up to 64 cells; the Python solution has no such limit.',
  question: 'Given a grid of land and water with exactly one island, return the island perimeter: the number of unit sides between land and water or the grid edge.',
  intuition: 'We check each cell and repeat: a land cell adds 4 sides, then removes 2 for each land neighbour above or to the left, until every cell is scanned.',
  approaches: [
    { name: 'Count sides per land cell', intuition: 'Each land cell adds 4. Each land neighbour above or to the left removes the 2 sides the two cells share.', time: 'O(rows x cols)', space: 'O(1)' },
  ],
}

function Problem463Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem463Scene run={run} step={step} />} />
}

export default withProblemStory(Problem463Visualizer, storyGuide);
