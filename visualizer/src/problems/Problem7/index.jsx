import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseIntegerScene from './ReverseIntegerScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';

// Independently authored walkthrough and boundary-case inputs for this page.
const authoredExamples = [
  { label: 'Mixed digits', x: 5081 },
  { label: 'Negative with trailing zero', x: -2600 },
  { label: 'Upper overflow', x: 1000000009 },
  { label: 'Lower overflow', x: -1000000009 },
  { label: 'Single digit', x: 7 },
];

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '7',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'x (32-bit signed integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.x) })),
  complexity: 'Time is O(log |x|), one step per decimal digit. Space is O(1).',
  question: 'Reverse the decimal digits of a signed 32-bit integer, and return 0 if the reversed value does not fit in the same 32-bit range.',
  approaches: [
    { name: 'Pop and push with bound checks', intuition: 'Pop the last digit of x, then check res × 10 + digit against the 32-bit limits before pushing it, so the check happens before any overflow.', time: 'O(log |x|)', space: 'O(1)' },
  ],
}

function ReverseIntegerVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <ReverseIntegerScene run={run} step={step} />} />
}

export default withProblemStory(ReverseIntegerVisualizer, storyGuide);
