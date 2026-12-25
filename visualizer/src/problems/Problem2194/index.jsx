import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import SheetView from './SheetView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2194',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'A range such as A1:C2',
  url: 'https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/',
  complexity: 'O(rows * columns) time for the output, which is the size of the range. The page caps columns at F.',
  question: "List every cell in a rectangular range of a spreadsheet given by its two corner cells, such as A1 to B3.",
  approaches: [
    { name: "Nested loops over columns and rows", intuition: "Convert the corners to column letters and row numbers, then walk the rectangle row by row.", time: "O(area)", space: "O(area)" },
  ],
  examples: [
    { label: 'Block', input: 'A1:C2' },
    { label: 'Single cell', input: 'D4:D4' },
    { label: 'One row', input: 'B3:C3' },
    { label: 'Full width', input: 'A1:F9' },
    { label: 'Tall column', input: 'E2:E9' },
    { label: 'Single corner cell', input: 'F1:F1' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SheetView run={run} step={step} />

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

export default function Problem2194Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
