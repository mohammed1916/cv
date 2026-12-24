import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/set-matrix-zeroes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SetMatrixZeroesScene from './SetMatrixZeroesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '73',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Grid as JSON rows, for example [[1,0],[2,3]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.matrix) })),
  complexity: 'Time is O(m × n) for an m by n grid. Space is O(m + n) for the marked row and column sets (the in-place O(1) variant is not shown).',
  question: 'Given an integer grid, set every cell in a row and a column to zero whenever that row or column already contains a zero, changing the grid in place.',
  approaches: [
    { name: 'Row and column marks', intuition: 'Record the rows and columns that hold an original zero, then clear every cell in a recorded row or column. Marks come from the original grid, so new zeros do not spread.', time: 'O(m × n)', space: 'O(m + n)' },
  ],
}

function SetMatrixZeroesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SetMatrixZeroesScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><SetMatrixZeroesVisualizer /></StoryGuideContext.Provider>
}
