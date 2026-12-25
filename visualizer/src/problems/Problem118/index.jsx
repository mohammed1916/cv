import OverviewVisual from './OverviewVisual';
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/pascal-triangle.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PascalTriangleScene from './PascalTriangleScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '118',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Number of rows (1 to 30)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(n^2) for n rows, because the output itself has n(n+1)/2 entries. Space is O(n^2) for the returned rows.',
  intuition: 'We build one row at a time, and repeat until we have the number of rows asked for.',
  question: 'Given a number of rows, return the first rows of Pascal\'s triangle, where each interior entry is the sum of the two entries above it.',
  approaches: [
    { name: 'Row-by-row recurrence', intuition: 'Each row starts and ends with 1. Every interior entry is the sum of the two entries directly above it in the previous row.', time: 'O(n^2)', space: 'O(n^2)' },
  ],
}

const renderVisual = ({ run, step }) => <PascalTriangleScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function PascalVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default PascalVisualizer;
