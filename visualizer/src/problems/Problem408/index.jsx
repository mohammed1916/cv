import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--408.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AbbreviationMatchScene from './AbbreviationMatchScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '408',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Word on line 1, abbreviation on line 2',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.word}\n${example.abbr}` })),
  complexity: 'Time is O(n + m) for word length n and abbreviation length m, because both pointers only move forward. Extra space is O(1) for the algorithm itself; the trace keeps one snapshot per step.',
  question: 'Decide whether an abbreviation, where each digit run stands for that many skipped letters, describes a word exactly.',
  approaches: [
    { name: 'Two pointers', intuition: 'Walk the abbreviation. A digit run skips letters in the word, and a letter must match the word letter at the pointer. Reject a leading zero, and finish only when both pointers reach their ends together.', time: 'O(n + m)', space: 'O(1)' },
  ],
}

function AbbreviationMatchVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <AbbreviationMatchScene run={run} step={step} />} />
}

export default withProblemStory(AbbreviationMatchVisualizer, storyGuide);
