import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/search-a-2d-matrix.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SearchMatrixScene from './SearchMatrixScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '74',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Matrix JSON (line 1) and target (line 2)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${JSON.stringify(example.matrix)}\n${example.target}` })),
  complexity: 'Time is O(log(m × n)) for m rows and n columns: one binary search over the flat index range. Space is O(1).',
  question: 'Given a matrix whose rows are sorted and whose rows chain in order, decide whether a target value appears in it.',
  approaches: [
    { name: 'Binary search on flat indices', intuition: 'Because the whole matrix is one sorted sequence, map a middle flat index to row and column and compare its value.', time: 'O(log(m × n))', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <SearchMatrixScene run={run} step={step} />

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

export default function SearchA2DMatrixVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

