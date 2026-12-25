import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2132',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with grid (0 empty, 1 occupied), stampHeight and stampWidth',
  url: 'https://leetcode.com/problems/stamping-the-grid/',
  complexity: 'O(m n) time for the prefix sums, the placements and the coverage pass; O(m n) extra space.',
  question: "Decide whether stamp rectangles of a fixed size can cover every empty cell of a grid without covering any occupied cell.",
  approaches: [
    { name: "2D prefix sums and difference array", intuition: "A stamp may sit at a corner only if its rectangle has no occupied cell, which a 2D prefix sum checks in constant time; a difference array marks the covered cells.", time: "O(m * n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Single cells fit', input: '{"grid":[[0,0,0],[0,1,0],[0,0,0]],"stampHeight":1,"stampWidth":1}' },
    { label: 'Blocked pocket', input: '{"grid":[[0,0,0,0],[0,1,0,0],[0,0,0,0]],"stampHeight":1,"stampWidth":2}' },
    { label: 'Full cover', input: '{"grid":[[0,0,0],[0,0,0]],"stampHeight":2,"stampWidth":3}' },
    { label: 'Single cell grid', input: '{"grid":[[0]],"stampHeight":1,"stampWidth":1}' },
    { label: 'Overlapping stamps share cells', input: '{"grid":[[0,0,0],[0,0,0],[0,0,0]],"stampHeight":2,"stampWidth":2}' },
    { label: 'No stamp covers the corner', input: '{"grid":[[0,0,0],[0,1,0],[0,0,0]],"stampHeight":2,"stampWidth":2}' },
    { label: 'Largest grid, full stamp', input: '{"grid":[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]],"stampHeight":8,"stampWidth":8}' },
    { label: 'Long run: 8 by 8 grid', input: '{"grid":[[1,0,1,0,1,0,1,0],[0,0,0,0,0,0,0,0],[1,0,0,0,1,0,1,0],[1,0,0,0,0,0,0,0],[0,1,0,1,1,0,0,1],[1,0,0,0,0,0,0,1],[0,0,0,0,1,0,0,0],[0,0,1,1,1,0,0,0]],"stampHeight":2,"stampWidth":3}' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => (
        <GraphTraversalView
          title="Grid: dark cells are occupied; the outlined cell is the stamp corner"
          grid={{ rows: step.grid.length, cols: step.grid[0].length, blocked: (r, c) => step.grid[r][c] === 1, text: (r, c) => (step.grid[r][c] === 1 ? '#' : '') }}
          current={step.current}
          frontier={step.stamp ?? []}
          frontierKind="stack"
          frontierTitle="Stamp cells"
          visited={step.covered}
          showFrontier={false}
          legend={{ frontier: 'cells under this stamp', visited: 'covered by a valid stamp', current: 'stamp corner' }}
        />
      )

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

export default function Problem2132Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"A stamp may sit at a corner only if its rectangle has no occupied cell, which a 2D prefix sum checks in constant time; a difference array marks the covered cells."}</p>}
    />
  );
}
