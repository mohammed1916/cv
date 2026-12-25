import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import AlternatingGridView from './AlternatingGridView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Enter the top left cell.' },
    { id: 'pop', label: 'Settle', description: 'Take the cheapest unsettled state.' },
    { id: 'relax', label: 'Move', description: 'Follow a move that matches the parity.' },
    { id: 'done', label: 'Result', description: 'The opposite corner is settled.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with rows and cols (grid size, from 1 to 6)',
  url: 'https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-i/',
  complexity: 'O(m * n) states with a heap gives O(m * n log(m * n)) time; this traced version selects by scanning, so it runs in O((m * n)^2) for the visualization, which caps each side at 6.',
  question: "In a grid, find the minimum cost path from the top-left to the bottom-right cell where the allowed moves alternate between two directions.",
  approaches: [
    { name: "Priority search", intuition: "Settle the cheapest cell each time and extend it with the alternating moves that the path must follow.", time: "O(mn log(mn))", space: "O(mn)" },
  ],
  examples: [
    { label: 'Three by three', input: '{"rows":3,"cols":3}' },
    { label: 'Narrow strip', input: '{"rows":2,"cols":4}' },
    { label: 'Single cell', input: '{"rows":1,"cols":1}' },
    { label: 'Square grid', input: '{"rows":2,"cols":2}' },
    { label: 'Largest grid', input: '{"rows":6,"cols":6}' },
    { label: 'Long run: 6 by 5 grid', input: '{"rows":6,"cols":5}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <AlternatingGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumCostPathWithAlternatingDirectionsI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderStateVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>The move number decides the direction, so the search tracks cost for each cell together with whether the next move goes forward or back.</p>
    </>} />
}
