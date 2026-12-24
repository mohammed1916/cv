import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/valid-anagram.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ValidAnagramScene from './ValidAnagramScene';
import OverviewVisual from './OverviewVisual';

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

const renderVisual = ({ run, step }) => <ValidAnagramScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function ValidAnagramVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default ValidAnagramVisualizer;

