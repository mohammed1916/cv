import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import AlternatingPathView from './AlternatingPathView'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases, examples, complexity, inputLabel } from './algorithm'

const definition = {
  question: "Find the cheapest walk across a grid from the top-left to the bottom-right cell, where entering each cell costs something and waiting on cells adds cost.",
  approaches: [
    { name: "Row-order DP", intuition: "Process cells in row order, keeping the cheaper of the two incoming moves plus the cell's entry cost.", time: "O(m * n)", space: "O(m * n)" },
  ],
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <AlternatingPathView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumCostPathWithAlternatingDirectionsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Because moves and waits strictly alternate, the timing never offers a choice: only the route does. Every cell on a route charges one entry and, unless it is the first or last cell, one wait.</p>
    <p>Moves only go right or down, so a cell can be entered from just two neighbours, both finished earlier in row order. Its cheapest total is the cheaper neighbour's total plus that neighbour's wait plus its own entry.</p>
  </>} />
}
