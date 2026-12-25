import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the top-left with no teleports used.' },
    { id: 'move', label: 'Right and down', description: 'Extend the cheapest arrivals inside the current teleport layer.' },
    { id: 'teleport', label: 'Teleport layer', description: 'Build the next layer from cheaper-or-equal cells at no cost.' },
    { id: 'done', label: 'Complete', description: 'Report the cheapest arrival within k teleports.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Grid and teleport limit {"grid", "k"} (JSON)',
  url: 'https://leetcode.com/problems/minimum-cost-path-with-teleportations/',
  complexity: 'O(k * (m n)^2) time in this layered form. The visualization caps the grid at 4 by 4 and k at 2.',
  question: "Find the minimum cost to reach the bottom-right cell of a grid using at most k teleports.",
  approaches: [
    { name: "Layered DP", intuition: "Build one layer per teleport count and relax moves within each layer.", time: "O(k * (mn)^2)", space: "O(k * mn)" },
  ],
  examples: [
    { label: 'Teleport', input: '{"grid":[[1,9],[1,1]],"k":1}' },
    { label: 'No teleport', input: '{"grid":[[0,5,1],[2,2,2]],"k":0}' },
    { label: 'Single cell', input: '{"grid":[[0]],"k":0}' },
    { label: 'Equal cells', input: '{"grid":[[3,3],[3,3]],"k":1}' },
    { label: 'Largest grid and values', input: '{"grid":[[9,9,9,9],[9,9,9,9],[9,9,9,9],[9,9,9,9]],"k":2}' },
    { label: 'Long run: 4 by 4 grid', input: '{"grid":[[4,7,7,6],[5,2,1,2],[1,4,2,2],[8,6,2,9]],"k":2}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const active = step.cell ? { row: step.cell[0], col: step.cell[1] } : null
    return <>
      <MatrixGrid matrix={run.input.grid} label="Grid values" activeCell={active} cellWidth={44} cellHeight={40} />
      <DistanceMatrixView label={step.layer >= 0 ? `Cheapest cost with ${step.layer} teleport(s) used` : 'Final layer'} matrix={step.matrix} activeCell={active} />
      <output aria-label="Best">{`Best so far: ${step.best === Infinity ? '∞' : step.best} (teleports allowed: ${run.input.k})`}</output>
    </>
  }

const renderReasoning = ({ step }) => <>
    <p>{step.message}</p>
    <p>Each teleport layer is a copy of the grid. A teleport adds one to the count and costs nothing, so layers are processed in order and the cheapest arrival per layer is kept.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function TeleportPath() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
