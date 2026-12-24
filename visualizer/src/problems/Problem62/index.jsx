import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/unique-paths.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UniquePathsScene from './UniquePathsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '62',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with m and n',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ m: example.m, n: example.n }) })),
  complexity: 'Time is O(m × n) for filling the table. Space is O(m × n) for the table (it can be reduced to one row).',
  question: 'Count the routes from the top-left cell to the bottom-right cell of an m by n grid when each move goes one cell right or one cell down.',
  approaches: [
    { name: 'Table of route counts', intuition: 'The number of routes into a cell equals the routes into the cell above plus the routes into the cell to its left. Fill the table row by row.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function UniquePathsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <UniquePathsScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><UniquePathsVisualizer /></StoryGuideContext.Provider>
}
