import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/valid-anagram.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ValidAnagramScene from './ValidAnagramScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '242',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object {"s": "...", "t": "..."}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s, t: example.t }) })),
  complexity: 'Time is O(n) for strings of length n. Space is O(σ) for the distinct letters (26 for lowercase English).',
  question: 'Given two strings s and t of lowercase letters, decide whether t is an anagram of s, meaning both contain the same letters with the same counts.',
  intuition: 'We do this step and repeat it until every letter of t has been matched, or one letter count goes below zero.',
  approaches: [
    { name: 'Count letters with one map', intuition: 'Add counts for s and subtract counts for t. The strings are anagrams when no count goes negative and the lengths match.', time: 'O(n)', space: 'O(σ)' },
    { name: 'Sort both strings', intuition: 'Sort each string and compare. It is simple and works for any characters, at O(n log n) time.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function ValidAnagramVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ValidAnagramScene run={run} step={step} />} />
}

export default withProblemStory(ValidAnagramVisualizer, storyGuide);
