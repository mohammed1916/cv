import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/search-a-2d-matrix-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SearchA2dMatrixIiScene from './SearchA2dMatrixIiScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '240',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object {"matrix": [[...]], "target": t}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ matrix: example.matrix, target: example.target }) })),
  complexity: 'Time is O(m + n): the pointer moves left or down on every comparison and never returns. Space is O(1).',
  question: 'Given a matrix whose rows and columns are each sorted ascending, report whether a target value appears in it.',
  approaches: [
    { name: 'Staircase from the top-right corner', intuition: 'A larger value rules out its column and a smaller value rules out its row, so each comparison removes a whole line of candidates.', time: 'O(m + n)', space: 'O(1)' },
    { name: 'Scan every cell', intuition: 'Check each value. It ignores the sorted order and is slower on large grids.', time: 'O(m · n)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <SearchA2dMatrixIiScene run={run} step={step} />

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

function SearchA2dMatrixIiVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default SearchA2dMatrixIiVisualizer;

