import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2133',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Square matrix as JSON rows',
  url: 'https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/',
  complexity: 'O(n^2) time with a set per row and column; O(n) extra space per line checked.',
  question: "Check whether every row and every column of an n by n matrix contains each value from 1 to n exactly once.",
  approaches: [
    { name: "Set per row and column", intuition: "Keep a set for each row and column and check that each has n distinct values.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Valid Latin square', input: '[[2,1],[1,2]]' },
    { label: 'Repeated in a column', input: '[[1,1],[2,2]]' },
    { label: 'Single cell', input: '[[1]]' },
    { label: 'Repeat in a row', input: '[[2,2],[1,1]]' },
    { label: 'Equal values down one column', input: '[[3,1,2],[3,2,1],[3,3,3]]' },
    { label: 'Largest 9 by 9 square', input: '[[1,2,3,4,5,6,7,8,9],[2,3,4,5,6,7,8,9,1],[3,4,5,6,7,8,9,1,2],[4,5,6,7,8,9,1,2,3],[5,6,7,8,9,1,2,3,4],[6,7,8,9,1,2,3,4,5],[7,8,9,1,2,3,4,5,6],[8,9,1,2,3,4,5,6,7],[9,1,2,3,4,5,6,7,8]]' },
    { label: 'Long run: 9 by 9 square', input: '[[1,6,2,7,3,8,4,9,5],[3,8,4,9,5,1,6,2,7],[5,1,6,2,7,3,8,4,9],[7,3,8,4,9,5,1,6,2],[9,5,1,6,2,7,3,8,4],[2,7,3,8,4,9,5,1,6],[4,9,5,1,6,2,7,3,8],[6,2,7,3,8,4,9,5,1],[8,4,9,5,1,6,2,7,3]]' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => (
        <RecordStateTable label="Rows and columns: values seen and numbers missing" columns={['line', 'values', 'missing']} rows={step.rows} activeRow={step.rows.length - 2 >= 0 ? step.rows.length - 2 : 0} />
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

export default function Problem2133Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Keep a set for each row and column and check that each has n distinct values."}</p>}
    />
  );
}
