import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'build', label: 'Build', description: 'Record the row and column of every value.' },
    { id: 'locate', label: 'Locate', description: 'Find the cell holding the queried value.' },
    { id: 'sum', label: 'Sum', description: 'Add the values in the chosen neighbour cells.' },
    { id: 'done', label: 'Answers', description: 'Every query has an answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid (square, distinct values) and calls ([method, value] pairs)',
  url: 'https://leetcode.com/problems/design-neighbor-sum-service/description/',
  complexity: 'O(n^2) to build the position table, O(1) per query.',
  question: "Design a service that returns the sum of the values adjacent to a given cell in a grid.",
  approaches: [
    { name: "Position table at build time", intuition: "The grid never changes, so a table of positions is built once, and each query checks at most eight cells.", time: "O(n^2) to build, O(1) per query", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Example', input: '{"grid":[[5,1,6],[2,8,3],[7,0,4]],"calls":[["adjacentSum",8],["diagonalSum",3]]}' },
    { label: 'Corner', input: '{"grid":[[4,0,3,8],[1,6,2,7],[5,9,10,11],[12,13,14,15]],"calls":[["diagonalSum",0],["adjacentSum",15]]}' },
    { label: 'Three by three, one call', input: '{"grid":[[0,1,2],[3,4,5],[6,7,8]],"calls":[["diagonalSum",0]]}' },
    { label: 'Largest side with edge values', input: '{"grid":[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24]],"calls":[["adjacentSum",24],["diagonalSum",0]]}' },
    { label: 'Tie: repeated call', input: '{"grid":[[0,1,2],[3,4,5],[6,7,8]],"calls":[["adjacentSum",4],["adjacentSum",4]]}' },
    { label: 'Long run: twelve calls', input: '{"grid":[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24]],"calls":[["adjacentSum",8],["diagonalSum",8],["adjacentSum",5],["adjacentSum",13],["adjacentSum",18],["adjacentSum",4],["diagonalSum",16],["diagonalSum",18],["diagonalSum",13],["adjacentSum",16],["adjacentSum",17],["adjacentSum",7]]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
  const n = run.input.grid.length
  const isNeighbour = (r, c) => (step.neighbours || []).some(x => x.at[0] === r && x.at[1] === c)
  const isCell = (r, c) => step.cell && step.cell[0] === r && step.cell[1] === c
  return <>
    <div role="table" aria-label="Grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 56px)`, gap: 6, margin: '12px 0' }}>
      {run.input.grid.flatMap((row, r) => row.map((v, c) => <div key={`${r}-${c}`} role="cell" style={{ height: 56, display: 'grid', placeItems: 'center', borderRadius: 6, border: '2px solid #be185d', background: isCell(r, c) ? '#be185d' : isNeighbour(r, c) ? 'rgba(190,24,93,0.25)' : 'transparent', color: isCell(r, c) ? '#fff' : 'inherit', fontWeight: 600 }}>{v}</div>))}
    </div>
    <output aria-label="Neighbour sums">{`answers: ${step.answers.map(a => (a === null ? 'null' : a)).join(', ')}${step.sum !== null && step.sum !== undefined ? ` (this sum: ${step.sum})` : ''}`}</output>
  </>
}

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function DesignNeighborSumService() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>The grid never changes, so the only expensive part, finding a value, is done once when the object is built.</p>
    <p>Each query then looks at at most eight cells around one position, and checks the bounds before reading each one.</p>
  </>} />
}
