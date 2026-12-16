import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--212.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem212Scene from './Problem212Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const presetText = example => `${JSON.stringify(example.board)}, ${JSON.stringify(example.words)}`

const definition = {
  ...algorithm,
  number: '212',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Board rows and words: [["a","b"],["c","d"]], ["ab","cd"] (up to 4×4 and 8 words)',
  examples: authoredExamples.map(example => ({ label: example.label, input: presetText(example) })),
  complexity: 'Time is O(m·n·4^L) worst case for an m×n board and maximum word length L, with the trie pruning most branches in practice. Space is O(total letters in words) for the trie plus O(m·n) for the path.',
  question: 'Given a grid of letters and a list of words, return every word that can be spelled by a path of adjacent cells without reusing a cell.',
  approaches: [
    { name: 'Trie with backtracking', intuition: 'Store the words in a trie, run one DFS from every cell, and stop a branch as soon as its prefix is not in the trie.', time: 'O(m·n·4^L) worst case', space: 'O(total word letters)' },
  ],
}

function Problem212Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem212Scene run={run} step={step} />} />
}

export default withProblemStory(Problem212Visualizer, storyGuide);
