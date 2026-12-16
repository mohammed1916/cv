import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/remove-invalid-parentheses.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RemoveInvalidParenthesesScene from './RemoveInvalidParenthesesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '301',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as { "s": "expression" }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s }) })),
  complexity: 'Time is exponential in the number of parentheses in the worst case, because each parenthesis may be kept or removed. The budget pruning cuts many branches. Space is O(n) for the recursion plus the output strings.',
  question: 'Given a string of lowercase letters and parentheses, remove the fewest parentheses so the string is valid, and return every distinct result.',
  approaches: [
    { name: 'Count the budget, then backtrack', intuition: 'Count unmatched parentheses first. Then search keep/remove choices that spend exactly that budget and keep the prefix balanced.', time: 'Exponential worst case', space: 'O(n) recursion depth' },
  ],
}

function RemoveInvalidParenthesesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveInvalidParenthesesScene run={run} step={step} />} />
}

export default withProblemStory(RemoveInvalidParenthesesVisualizer, storyGuide);
