import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start pixel', description: 'Remember the colour being replaced.' },
    { id: 'paint', label: 'Paint', description: 'A neighbour of the old colour gets the new colour.' },
    { id: 'visit', label: 'Expand', description: 'Check the four neighbours of the next cell on the stack.' },
    { id: 'done', label: 'Complete', description: 'Return the repainted image.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'image, sr, sc and color (JSON object)',
  url: 'https://leetcode.com/problems/flood-fill/',
  complexity: 'O(rows * columns) time and O(rows * columns) space for the stack in the worst case.',
  question: "Recolour the connected region of matching pixels that touches a starting cell.",
  approaches: [
    { name: "Flood fill DFS", intuition: "Spread outwards from the start across neighbours with the original colour.", time: "O(mn)", space: "O(mn)" },
  ],
  examples: [
    { label: 'Corner fill', input: '{"image":[[3,3,0],[3,0,0],[0,3,3]],"sr":0,"sc":0,"color":7}' },
    { label: 'Ring', input: '{"image":[[5,5,5],[5,1,5],[5,5,5]],"sr":0,"sc":1,"color":9}' },
    { label: 'Same colour', input: '{"image":[[4,4],[4,2]],"sr":0,"sc":0,"color":4}' },
    { label: 'Start colour already set', input: '{"image":[[1]],"sr":0,"sc":0,"color":1}' },
    { label: 'Single pixel', input: '{"image":[[0]],"sr":0,"sc":0,"color":5}' },
    { label: 'Largest colour value', input: '{"image":[[0,0],[0,0]],"sr":1,"sc":1,"color":65535}' },
    { label: 'Long run: 8 by 8 image', input: '{"image":[[1,2,2,2,2,2,0,0],[1,2,1,2,1,1,1,0],[2,1,0,1,0,0,2,2],[0,0,0,2,0,1,0,2],[1,2,0,0,1,2,1,2],[0,0,2,2,2,1,0,0],[1,0,0,1,2,1,0,2],[2,0,2,1,1,1,2,0]],"sr":3,"sc":4,"color":9}' },
  ],
}

export default function FloodFill() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <MatrixGrid label="Image (the fill frontier is on the stack)" matrix={step.grid}
      activeCell={step.cell ? { row: step.cell[0], col: step.cell[1] } : null}
      highlightedCells={step.painted.map(([row, col]) => ({ row, col }))}
      dimmedCells={[]} />
    <p><strong>Stack:</strong> {step.stack.length ? step.stack.map(([r, c]) => `(${r}, ${c})`).join(' ') : 'empty'}</p>
    <output aria-label="Message">{step.message}</output>
    <p>{`Start (${run.input.sr}, ${run.input.sc}) replaces ${run.input.image[run.input.sr][run.input.sc]} with ${run.input.color}.`}</p>
  </>} renderReasoning={() => <>
    <p>A pixel is repainted only when it is connected to the start through pixels of the old colour along sides, not diagonals.</p>
    <p>The stack holds painted pixels whose neighbours are not yet checked. When it empties, the whole connected region has been reached.</p>
  </>} />
}
