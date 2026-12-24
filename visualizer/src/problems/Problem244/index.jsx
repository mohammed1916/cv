import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/shortest-word-distance-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ShortestWordDistanceIiScene from './ShortestWordDistanceIiScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '244',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: [words, word1, word2]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Constructor: O(n) time and space for n indexed words. Each query: O(|A| + |B|) time with no extra space, where A and B are the two position lists.',
  question: 'Build an object from a word list that answers, for any two different words, the smallest distance between an occurrence of one and an occurrence of the other. Queries repeat, so the index is built once.',
  approaches: [
    { name: 'Index then merge two sorted lists', intuition: 'Store each word’s positions in increasing order. For a query, walk both lists with one pointer each, always advancing the smaller position.', time: 'O(n) build, O(|A| + |B|) per query', space: 'O(n)' },
    { name: 'Scan the whole list per query', intuition: 'Rescan words for every query and track the last position of each word.', time: 'O(n) per query', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <ShortestWordDistanceIiScene run={run} step={step} />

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

function ShortestWordDistanceIiVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default ShortestWordDistanceIiVisualizer;

