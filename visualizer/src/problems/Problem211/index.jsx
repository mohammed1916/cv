import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--211.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem211Scene from './Problem211Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Each preset starts from the same three stored words so that its single operation has context.
const SEED = 'add bad; add dad; add mad'
const presetText = example => example.isAdd === 'true'
  ? `${SEED}; add ${example.word}`
  : `${SEED}; search ${example.word}`

const definition = {
  ...algorithm,
  number: '211',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Operations: "add word; search pattern; ..." (lowercase letters, "." wildcard in searches, at most 10 operations)',
  examples: authoredExamples.map(example => ({ label: example.label, input: presetText(example) })),
  complexity: 'addWord is O(L) for a word of length L. search is O(L) for an exact pattern and can visit up to all stored nodes with wildcards. Space is O(total letters stored).',
  question: 'Design a word dictionary that stores words, and answers whether any stored word matches a pattern in which "." stands for any single letter.',
  approaches: [
    { name: 'Trie with DFS on wildcards', intuition: 'Store words as root-to-end paths; for a "." try every child, and for a letter follow only its child.', time: 'addWord O(L); search O(L) exact, up to O(26^L) worst case with many dots', space: 'O(total letters)' },
  ],
}

function Problem211Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem211Scene run={run} step={step} />} />
}

export default withProblemStory(Problem211Visualizer, storyGuide);
