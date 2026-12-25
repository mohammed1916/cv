import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import LeftmostOneView from './LeftmostOneView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Dimensions', description: 'Read the grid size.' },
    { id: 'init', label: 'Corner', description: 'Begin at the top-right corner.' },
    { id: 'check', label: 'Bounds', description: 'Test whether the cursor is still on the grid.' },
    { id: 'probe', label: 'Probe', description: 'Read one cell with get.' },
    { id: 'hit', label: 'Record', description: 'A one moves the best column left.' },
    { id: 'left', label: 'Left', description: 'Look one column further left.' },
    { id: 'down', label: 'Down', description: 'A zero rules out this row.' },
    { id: 'done', label: 'Result', description: 'Report the leftmost column with a one.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Binary matrix as rows of 0 and 1, each row sorted (e.g. [[0,0,1],[0,1,1]])',
  url: 'https://leetcode.com/problems/leftmost-column-with-at-least-a-one/',
  complexity: 'O(rows + cols) get calls: the cursor starts at the top-right corner and only moves left or down, so no cell is read twice. The visualization caps the matrix at 8 x 8; the official query budget is not checked here.',
  question: "Find the leftmost column that contains a one in a binary matrix you can only query.",
  approaches: [
    { name: "Staircase search from top-right", intuition: "Start in the top-right and move left on a one, down otherwise.", time: "O(rows + cols)", space: "O(1)" },
  ],
  examples: [
    { label: 'Staircase', input: '[[0,0,0,0,1],[0,0,1,1,1],[0,0,0,1,1]]' },
    { label: 'Narrow band', input: '[[0,0,0,0,0,0],[0,0,0,0,1,1],[0,0,0,1,1,1],[0,1,1,1,1,1]]' },
    { label: 'No ones', input: '[[0,0,0],[0,0,0]]' },
    { label: 'One cell', input: '[[0]]' },
    { label: 'Equal rows', input: '[[1,1],[1,1]]' },
    { label: 'Largest 8 by 8 grid', input: '[[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1]]' },
    { label: 'Long run: 8 by 8 sorted rows', input: '[[0,0,0,0,0,0,0,1],[0,0,0,0,0,1,1,1],[0,1,1,1,1,1,1,1],[0,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,1],[0,0,0,0,0,0,1,1],[0,0,1,1,1,1,1,1]]' },
  ],
}

const renderVisualStep = ({ run, step }) => <LeftmostOneView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LeftmostColumnWithOne() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step?.message}</p>
    <p>Each row is sorted, so a zero at the cursor rules out the whole row from that column leftward. A one only pulls the cursor further left.</p>
  </>} />
}
