import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--208.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ImplementTrieScene from './ImplementTrieScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Each preset starts from two seed inserts, so the trie has shared branches before the preset's own operation.
const SEED = ['insert apple', 'insert apply']

const definition = {
  ...algorithm,
  number: '208',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'One operation per line: insert word, search word, or startsWith prefix (lowercase, visual limit 30 lines)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: [...SEED, `${example.operation} ${example.word}`].join('\n'),
  })),
  complexity: 'Each insert, search or startsWith costs O(L) for a word of length L. Space is O(total letters inserted) for the trie nodes.',
  intuition: 'Store words letter by letter in a tree. Each path from the root spells a prefix, so searching and prefix checks just follow letters.',
  question: 'Build a prefix tree that supports inserting words, checking whether a full word was inserted, and checking whether any inserted word starts with a given prefix.',
  approaches: [
    { name: 'Trie with a child map per node', intuition: 'Each node holds a child for each letter used so far and a flag for word ends. Insert creates missing nodes; search and startsWith follow existing nodes.', time: 'O(L) per operation', space: 'O(total letters)' },
    { name: 'Stored word list', intuition: 'Keep every inserted word in a list and scan it for each query. Simple, but each query costs time proportional to the number of stored words.', time: 'O(n * L) per query', space: 'O(total letters)' },
  ],
}

function ImplementTrieVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ImplementTrieScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>{step.why}</p>
  </>} />
}

export default withProblemStory(ImplementTrieVisualizer, storyGuide);
