import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/verbal-arithmetic-puzzle.js';
import VerbalArithmeticScene from './VerbalArithmeticScene';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

// Turns "AB + CD = EF" into the JSON input the solver reads.
const toInput = equation => {
  const [left, right] = equation.split('=');
  return JSON.stringify({ words: left.split('+').map(word => word.trim()), result: right.trim() });
};

// Authored presets. Presets with more than five distinct letters are left out: they exceed the visual limit.
const examples = authoredExamples
  .filter(example => new Set(example.equation.replace(/[^A-Z]/g, '')).size <= 5)
  .map(example => ({ label: example.label, input: toInput(example.equation) }));

const definition = {
  ...algorithm,
  number: '1307',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Puzzle JSON: {"words": [...], "result": "..."}',
  examples,
  complexity: 'Backtracking tries at most 10 × 9 × … digit assignments for the distinct letters. The visual allows five distinct letters, so at most 30,240 full assignments.',
  question: 'Given words and a result word, assign distinct digits to letters so that the words sum to the result, with no leading zero.',
  approaches: [
    { name: 'Backtracking with weights', intuition: 'Each letter gets a weight from its place values (positive in the words, negative in the result). A valid assignment makes the weighted sum zero.', time: 'O(10! / (10 - k)!) for k letters', space: 'O(k)' },
  ],
};

function VerbalArithmeticVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <VerbalArithmeticScene run={run} step={step} />} />;
}

export default withProblemStory(VerbalArithmeticVisualizer, storyGuide);
