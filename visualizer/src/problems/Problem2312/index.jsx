import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty boards', description: 'A board with no area is worth nothing.' },
    { id: 'cell', label: 'Board value', description: 'Compare the best single piece with every edge-to-edge cut.' },
    { id: 'done', label: 'Complete', description: 'Report the value of the full board.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with m, n, and prices as [height, width, price] (JSON)',
  url: 'https://leetcode.com/problems/selling-pieces-of-wood/',
  complexity: 'O(m * n * (m + n)) time and O(m * n) space. The visualization caps the board at 6 by 6 with up to 6 pieces.',
  question: "A wooden board is cut into rectangles with given prices; find the most money obtainable by cutting the board.",
  approaches: [
    { name: "Interval DP over sub-rectangles", intuition: "Try each horizontal and vertical cut of every sub-board and keep the best total.", time: "O(m * n * (m + n))", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Three piece types', input: '{"m":5,"n":4,"prices":[[2,3,7],[1,4,5],[3,2,9]]}' },
    { label: 'Tight-fit board', input: '{"m":3,"n":3,"prices":[[1,1,2],[3,2,11],[2,3,4]]}' },
    { label: 'One cell board', input: '{"m":1,"n":1,"prices":[[1,1,4]]}' },
    { label: 'Equal cut values', input: '{"m":2,"n":2,"prices":[[1,1,3],[2,2,12]]}' },
    { label: 'Only one piece type', input: '{"m":3,"n":4,"prices":[[3,4,50]]}' },
    { label: 'Largest board, 6 by 6', input: '{"m":6,"n":6,"prices":[[6,6,1000],[1,1,1],[2,3,5],[3,2,5],[1,6,30],[6,1,30]]}' },
    { label: 'Long run: 6 by 6, six pieces', input: '{"m":6,"n":6,"prices":[[1,6,866],[2,2,330],[6,5,658],[3,5,24],[1,3,899],[1,5,455]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DPTable title="Best value (rows: height, columns: width)" values={step.table}
      activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />
    <output aria-label="Result">{step.phase === 'done' ? `Answer: ${run.result}` : `Board ${run.input.m} by ${run.input.n}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function SellingPiecesOfWood() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Pieces cannot be rotated, and each cut runs from one edge of the board to the other, so every board splits into two smaller boards.</p>
    <p>A board is worth either its best single piece or the best sum of two smaller boards from one cut.</p>
  </>} />
}
