import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the top left corner.' },
    { id: 'pop', label: 'Visit', description: 'Take the next cell from the deque.' },
    { id: 'relax', label: 'Relax', description: 'A cheaper route to a neighbor was found.' },
    { id: 'done', label: 'Result', description: 'Compare the target cost with health.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid (rows of 0 and 1) and health',
  url: 'https://leetcode.com/problems/find-a-safe-walk-through-a-grid/',
  complexity: 'O(m * n) time and space, since every edge costs 0 or 1 and a deque handles both.',
  question: "Find out whether a walk from the top-left to the bottom-right cell is possible while keeping health above zero, where some cells cost health.",
  approaches: [
    { name: "0-1 breadth-first search", intuition: "Every move costs 0 or 1 health, so a deque-based breadth-first search finds the least health cost to each cell.", time: "O(m * n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Example', input: '{"grid":[[0,0,1],[1,0,0],[1,1,0]],"health":2}' },
    { label: 'Too costly', input: '{"grid":[[0,1,0],[0,1,0],[0,0,0]],"health":2}' },
    { label: 'Single safe cell', input: '{"grid":[[0]],"health":1}' },
    { label: 'Health equals cost', input: '{"grid":[[0,1,0]],"health":2}' },
    { label: 'Largest grid, full health', input: '{"grid":[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]],"health":10}' },
    { label: 'Long run: generated 6x6 grid', input: '{"grid":[[1,0,1,0,1,0],[1,0,1,0,1,0],[1,0,1,0,1,0],[1,0,1,0,1,0],[1,0,1,0,1,0],[1,0,1,0,1,0]],"health":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid label="Grid (1 = unsafe)" matrix={run.input.grid} activeCell={step.at ? { row: step.at[0], col: step.at[1] } : null} />
    <MatrixGrid label="Cheapest unsafe count reaching each cell" matrix={step.cost.map(row => row.map(v => (v === Infinity ? '∞' : v)))} activeCell={step.at ? { row: step.at[0], col: step.at[1] } : null} />
    <p>{`Deque (front first): ${step.queue ? step.queue.map(([r, c]) => `(${r}, ${c})`).join(' ') || 'empty' : ''}`}</p>
    <output aria-label="Walk cost">{`${step.message}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindASafeWalkThroughAGrid() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each unsafe cell costs one health, so the cost of a route is the number of 1 cells on it.</p>
    <p>Because every step costs 0 or 1, a deque gives shortest costs: safe steps go to the front, unsafe steps to the back.</p>
  </>} />
}
