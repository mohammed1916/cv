import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import KPathsGridView from './KPathsGridView'
import { buildTrace, parseInput, code, python, phases, alternatives } from './algorithm'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with m, n and k',
  url: 'https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/',
  complexity: 'O(m n) time and space to carve the grid and count its routes.',
  question: "Build an m by n grid of free and blocked cells with exactly k right-and-down routes, or report that it is impossible.",
  approaches: [
    { name: "Carve and count routes", intuition: "Carve the grid and count its routes with a DP table.", time: "O(m x n)", space: "O(m x n)" },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'Strip of three', input: '{"m":4,"n":5,"k":3}' },
    { label: 'Two diamonds', input: '{"m":5,"n":4,"k":4}' },
    { label: 'Tall and narrow', input: '{"m":5,"n":2,"k":4}' },
    { label: 'One route', input: '{"m":3,"n":6,"k":1}' },
    { label: 'Impossible', input: '{"m":1,"n":6,"k":3}' },
    { label: "Single cell", input: '{"m":1,"n":1,"k":1}' },
    { label: "Square tie", input: '{"m":4,"n":4,"k":2}' },
    { label: "Largest grid", input: '{"m":10,"n":10,"k":4}' },
    { label: "Long run: 10 by 9 grid", input: '{"m":10,"n":9,"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <KPathsGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CreateGridWithExactlyKPathsI() {
  return <>
  <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Blocking a cell can only remove routes, so a free grid sets the ceiling. It holds one route for each way to arrange the downward steps among all the moves. If k is above that number, no grid exists.</p>
    <p>Two building blocks reach every k up to 4 below the ceiling. Routes add when a strip offers k separate places to step across, and they multiply when two diamonds sit in a row, so 2 × 2 gives 4 in a grid too short for a strip of 4.</p>
    <p>Everything else stays blocked so no extra route sneaks in. Counting routes cell by cell then confirms the construction: each free cell adds what arrives from above and from the left.</p>
  </>} />
  </>
}
