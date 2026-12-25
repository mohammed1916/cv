import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import RecurrenceGrid from '../../components/shared/RecurrenceGrid'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Outer pair', description: 'Price the first mirror pair: the two outermost houses.' },
    { id: 'pairs', label: 'Inner pairs', description: 'Move inward one mirror pair at a time, keeping both colors different from the previous pair.' },
    { id: 'done', label: 'Result', description: 'Take the cheapest state of the innermost pair.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Painting JSON with n and cost (n × 3)',
  url: 'https://leetcode.com/problems/paint-house-iv/',
  complexity: 'O(n) time and O(1) extra space for n houses, since each mirror pair has six color states. The visualization caps n at 12.',
  question: "Paint a row of houses with six colours so that mirror-paired houses follow a rule, and find the minimum cost.",
  approaches: [
    { name: "Six-state pass", intuition: "Process each mirror pair once while keeping the best cost for each of six colour states.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four houses', input: '{"n":4,"cost":[[1,4,2],[3,1,5],[2,6,1],[4,2,3]]}' },
    { label: 'Six houses', input: '{"n":6,"cost":[[5,1,3],[2,6,4],[1,2,7],[3,3,1],[6,2,2],[4,1,5]]}' },
    { label: 'Two houses', input: '{"n":2,"cost":[[0,0,0],[20,20,20]]}' },
    { label: 'Equal costs tie', input: '{"n":4,"cost":[[1,1,1],[1,1,1],[1,1,1],[1,1,1]]}' },
    { label: 'Twelve houses, extremes', input: '{"n":12,"cost":[[20,0,20],[0,20,0],[20,0,20],[0,20,0],[20,0,20],[0,20,0],[20,0,20],[0,20,0],[20,0,20],[0,20,0],[20,0,20],[0,20,0]]}' },
    { label: 'Long run: 12 houses', input: '{"n":12,"cost":[[13,10,15],[13,14,18],[6,12,8],[19,10,1],[14,4,12],[18,15,7],[4,11,13],[10,9,9],[19,4,6],[7,10,10],[3,13,15],[4,9,11]]}' },
  ],
}

const renderVisualStep = ({ step }) => <RecurrenceGrid
    label="Mirror-pair DP table (colors shown 1 to 3)" rowLabels={step.rowLabels} columnLabels={step.columnLabels}
    row={Math.max(0, step.row)} column={Math.max(0, step.column)}
    valueAt={(r, c) => (step.table[r][c] === null ? '–' : step.table[r][c])}
    roleAt={(r, c) => (r === step.row && c === step.column ? 'current' : (step.row > 0 && r === step.row - 1 ? 'source' : ''))} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PaintHouseIV() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The houses are processed in mirror pairs, so the only constraints between pairs are the two adjacent sides; each pair keeps its two colors distinct.</p>
  </>} />
}
