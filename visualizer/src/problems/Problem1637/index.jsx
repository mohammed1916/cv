import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1637',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with points: a list of [x, y] pairs',
  url: 'https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/',
  question: "Find the widest vertical strip between two points' x-values that contains no point inside it.",
  intuition: "Only the x values matter. After sorting them, the widest empty strip is the largest gap between two neighbours.",
  approaches: [
    { name: "Sort x and take gaps", intuition: "Sort the distinct x-values and take the largest gap between neighbours.", time: "O(n log n)", space: "O(n)" },
  ],
}

const renderVisual = ({ run, step }) => <View run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1637Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Only the x coordinates matter for vertical areas. The y values can be anything.</p>
      <p>After sorting the x values, the widest empty strip is the largest difference between two neighbours.</p>
      <p><strong>Edge notes:</strong> points on one vertical line leave no strip, duplicate x values add no width, and negative x values sort like any others.</p>
    </>}
  />
}
