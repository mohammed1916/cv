import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Single stones', description: 'A segment of one stone scores nothing.' },
    { id: 'split', label: 'Try a split', description: 'Compare the two parts and add the score of the part Alice keeps.' },
    { id: 'interval', label: 'Segment best', description: 'Keep the best split for this segment.' },
    { id: 'done', label: 'Complete', description: 'Report the best score for the whole row.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Stones (JSON object with stones as a list of positive values)',
  url: 'https://leetcode.com/problems/stone-game-v/',
  complexity: 'O(n^3) time and O(n^2) space. The visualization caps input at 8 stones.',
  question: "Score a row of stones by repeatedly splitting it and keeping the better half.",
  approaches: [
    { name: "Interval DP", intuition: "For each segment, try each split and keep the best score for the part Alice keeps.", time: "O(n^3)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Six stones', input: '{"stones":[6,2,3,4,5,5]}' },
    { label: 'Seven equal', input: '{"stones":[7,7,7,7,7,7,7]}' },
    { label: 'Single stone', input: '{"stones":[4]}' },
    { label: 'Two stones', input: '{"stones":[2,9]}' },
    { label: 'Largest: 8 stones', input: '{"stones":[20,1,20,1,20,1,20,1]}' },
    { label: 'Long run: 8 stones', input: '{"stones":[14,19,6,1,20,18,16,2]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Stones" length={run.input.stones.length} valueAt={i => run.input.stones[i]}
      roleAt={i => !step.cell ? '' : i === step.cell[0] ? 'l' : i === step.cell[1] ? 'r' : i === step.split ? 'split' : i > step.cell[0] && i < step.cell[1] ? 'window' : ''} />
    <DPTable title="best[i][j]: score from stones i to j" values={step.table}
      rowLabels={step.table.map((_, i) => i + 1)} columnLabels={step.table.map((_, j) => j + 1)}
      activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />
    <output aria-label="Status">{step.message}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function StoneGameV() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Bob always throws away the larger part, so Alice scores the smaller part and continues in it.</p>
    <p>A segment's best score is the best split: the smaller side's sum plus the best score of the side that is kept. A tie lets Alice pick the better side.</p>
  </>} />
}
