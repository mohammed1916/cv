import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/nqueens.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_MAX_N } from './algorithm';
import NQueensScene from './NQueensScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '51',
  parse: parseInput,
  build: n => assertWorkspaceRun(algorithm, buildTrace(n)),
  inputLabel: `Board size n (whole number, visual limit ${VISUAL_MAX_N})`,
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n!) in the worst case, though pruning cuts most branches. Space is O(n) for the sets and recursion, plus the stored solutions.',
  question: 'Place n queens on an n×n board so that no two queens share a row, column or diagonal. Return every distinct placement.',
  approaches: [
    { name: 'Row-by-row backtracking with sets', intuition: 'Place one queen per row. Keep sets of used columns and diagonals, skip any attacked square, and undo each placement before the next column.', time: 'O(n!)', space: 'O(n)' },
  ],
}

function NQueensVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <NQueensScene run={run} step={step} />} />
}

export default withProblemStory(NQueensVisualizer, storyGuide);
