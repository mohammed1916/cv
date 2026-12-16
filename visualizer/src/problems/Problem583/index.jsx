import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/delete-operation.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DeleteOperationScene from './DeleteOperationScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '583',
  intuition: 'We compare one character pair per table cell and repeat until every cell is filled; the corner cell then gives the common length.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two lowercase strings (JSON object with s1 and s2)',
  // The empty-string preset is left out: the official bounds require 1 to 500 characters per string.
  examples: authoredExamples
    .filter(example => example.s1 && example.s2)
    .map(example => ({ label: example.label, input: JSON.stringify({ s1: example.s1, s2: example.s2 }) })),
  complexity: 'Time is O(m × n) for strings of length m and n. Space is O(m × n) for the full table, or O(n) with a rolling row.',
  question: 'Find the fewest single-character deletions, applied to either string, that make two strings identical.',
  approaches: [
    { name: 'Longest common subsequence table', intuition: 'The characters kept form a common subsequence, so the answer is m + n minus twice the longest common subsequence length.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function DeleteOperationVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DeleteOperationScene run={run} step={step} />} />
}

export default withProblemStory(DeleteOperationVisualizer, storyGuide);
