import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/search-a-2d-matrix.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SearchMatrixScene from './SearchMatrixScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '74',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Matrix JSON (line 1) and target (line 2)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${JSON.stringify(example.matrix)}\n${example.target}` })),
  complexity: 'Time is O(log(m × n)) for m rows and n columns: one binary search over the flat index range. Space is O(1).',
  question: 'Given a matrix whose rows are sorted and whose rows chain in order, decide whether a target value appears in it.',
  approaches: [
    { name: 'Binary search on flat indices', intuition: 'Because the whole matrix is one sorted sequence, map a middle flat index to row and column and compare its value.', time: 'O(log(m × n))', space: 'O(1)' },
  ],
}

function SearchA2DMatrixVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SearchMatrixScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><SearchA2DMatrixVisualizer /></StoryGuideContext.Provider>
}
