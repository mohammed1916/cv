import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/triangle.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TriangleScene from './TriangleScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '120',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Triangle rows (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(n²) for n rows, since every cell is relaxed once. Space is O(n) for the single dp row (the input is used in place of a copy of the triangle).',
  question: 'Given a triangle of integers, find the smallest total of a path from the top cell to any cell in the bottom row, where each step moves to one of the two adjacent cells in the next row.',
  approaches: [
    { name: 'Bottom-up dynamic programming', intuition: 'Start from the bottom row and fold each row upward: each cell adds the smaller of its two children. One dp row is overwritten in place.', time: 'O(n²)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <TriangleScene run={run} step={step} />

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

export default function TriangleVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

