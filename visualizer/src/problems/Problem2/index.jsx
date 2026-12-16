import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/add-two-numbers.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AddTwoNumbersScene from './AddTwoNumbersScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '2',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"l1": [...], "l2": [...]} (digits, least significant first)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ l1: example.l1, l2: example.l2 }),
  })),
  complexity: 'Time is O(max(m, n)) for lists of length m and n, since each column is visited once. Space is O(max(m, n)) for the result.',
  question: 'Two numbers are stored as digit lists with the least significant digit first. Return the digit list of their sum.',
  approaches: [
    { name: 'Column addition with a carry', intuition: 'Add the digits in each column with the carry from the previous column. Each new digit is sum mod 10, and the carry is sum div 10.', time: 'O(max(m, n))', space: 'O(max(m, n))' },
  ],
}

function AddTwoNumbers() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <AddTwoNumbersScene run={run} step={step} />} />
}

export default withProblemStory(AddTwoNumbers, storyGuide);
