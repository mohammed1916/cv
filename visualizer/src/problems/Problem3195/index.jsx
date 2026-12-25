import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No 1 has been seen yet.' },
    { id: 'row', label: 'Row with 1s', description: 'Widen the box to include every 1 in this row.' },
    { id: 'done', label: 'Complete', description: 'Report the box area.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Binary grid as JSON array of rows (1 to 6 by 1 to 6)',
  url: 'https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-i/',
  complexity: 'O(R * C) time over the grid, O(1) extra space.',
  question: "Find the smallest rectangle area that covers every 1 in a binary grid.",
  approaches: [
    { name: "Bounding box of the ones", intuition: "A single rectangle covers every 1 exactly when it reaches the top, bottom, left and right extremes of the 1s.", time: "O(R * C)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two rows, three columns', input: '[[0,1,0],[1,0,0]]' },
    { label: 'Corner', input: '[[1,0],[0,0]]' },
    { label: 'One cell', input: '[[1]]' },
    { label: 'Single one in a corner', input: '[[0,0],[0,1]]' },
    { label: 'Full 6 by 6 grid', input: '[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]]' },
    { label: 'Long run: 6 by 6 grid', input: '[[1,1,1,1,0,0],[1,1,0,1,0,1],[1,1,1,1,1,0],[0,1,1,1,1,1],[0,1,0,0,1,1],[0,1,0,1,0,1]]' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const highlighted = []
    if (step.box) {
      for (let r = step.box.top; r <= step.box.bottom; r++) for (let c = step.box.left; c <= step.box.right; c++) highlighted.push({ row: r, col: c })
    }
    return <>
      <MatrixGrid matrix={run.input} label="Grid with covering box" highlightedCells={highlighted} />
      <output aria-label="Box pointers">{step.box ? `top = ${step.box.top}, bottom = ${step.box.bottom}, left = ${step.box.left}, right = ${step.box.right}` : 'top, bottom, left and right are not set yet'}</output>
      <output aria-label="Box area">{step.area === null ? 'No 1 seen yet' : `Box area so far: ${step.area}`}</output>
      <p>{step.message}</p>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumAreaOnesI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A single rectangle covers every 1 exactly when it reaches the topmost, bottommost, leftmost and rightmost 1, so only those four extremes matter.</p>
  </>} />
}
