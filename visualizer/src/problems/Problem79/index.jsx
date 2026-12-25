import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/word-search.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordSearchScene from './WordSearchScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '79',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON {"board": [[...]], "word": "..."}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ board: example.board, word: example.word }) })),
  complexity: 'Time is O(m * n * 4^L) in the worst case for an m x n board and a word of length L, because each start cell can branch four ways per letter. Space is O(m * n) for the visited marks and the recursion depth of at most L.',
  question: 'Given a grid of letters and a word, decide whether the word can be traced by moving to orthogonally adjacent cells, never using the same cell twice in one path.',
  approaches: [
    { name: 'Depth-first search with backtracking', intuition: 'From each cell matching the first letter, extend the path to neighbours that match the next letter. Mark cells on the path and unmark them when a branch fails.', time: 'O(m * n * 4^L)', space: 'O(m * n)' },
  ],
}

const renderVisual = ({ run, step }) => <WordSearchScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function WordSearchVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

