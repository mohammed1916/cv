import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rotate-image.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RotateImageScene from './RotateImageScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '48',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Square matrix as JSON rows',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.matrix) })),
  complexity: 'Time is O(n²) and extra space is O(1), because the rotation is done in place. The trace view is drawn up to an 8 × 8 grid.',
  question: 'Rotate a square matrix 90 degrees clockwise, changing the matrix itself instead of returning a new one.',
  approaches: [
    { name: 'Transpose, then reverse each row', intuition: 'Swapping across the main diagonal and then reversing every row moves each value to its clockwise destination without a second matrix.', time: 'O(n²)', space: 'O(1)' },
  ],
}

function RotateImageVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <RotateImageScene run={run} step={step} />} />
}

export default withProblemStory(RotateImageVisualizer, storyGuide);
