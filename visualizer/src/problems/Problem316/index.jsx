import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/remove-duplicate-letters.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RemoveDuplicateLettersScene from './RemoveDuplicateLettersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '316',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Input as JSON: { "s": "lowercase letters" }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s }) })),
  complexity: 'Time is O(n): each letter is pushed and popped at most once. Space is O(1) extra for the 26-letter alphabet, plus the output.',
  question: 'Given a string of lowercase letters, keep exactly one copy of each letter and choose the smallest result in dictionary order.',
  approaches: [
    { name: 'Monotonic stack with last positions', intuition: 'Pop a larger top letter only when it appears again later, so the letter can be restored after it.', time: 'O(n)', space: 'O(1) for the alphabet' },
  ],
}

function RemoveDuplicateLettersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveDuplicateLettersScene run={run} step={step} />} />
}

export default withProblemStory(RemoveDuplicateLettersVisualizer, storyGuide);
