import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/powx-n.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PowXNScene from './PowXNScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '50',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'x and n (for example: 2 10)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.x} ${example.n}` })),
  complexity: 'Time is O(log |n|), one step per bit of the exponent. Space is O(1) for the iterative form.',
  question: 'Compute x raised to the integer power n, where n may be negative.',
  approaches: [
    { name: 'Binary exponentiation', intuition: 'Write n in binary. Square the base at each bit, and multiply it into the result when that bit is 1. Negative n becomes 1/x with -n.', time: 'O(log |n|)', space: 'O(1)' },
  ],
}

function PowXNVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <PowXNScene run={run} step={step} />} />
}

export default withProblemStory(PowXNVisualizer, storyGuide);
