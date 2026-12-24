import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1706',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON grid of 1 (moves right) and -1 (moves left) with equal row lengths',
  url: 'https://leetcode.com/problems/where-will-the-ball-fall/',
  question: "Drop a ball into a grid of diagonal deflectors and report the column where each ball leaves the bottom, or -1 when it is stuck.",
  approaches: [
    { name: "Simulate each ball", intuition: "Trace each ball row by row, checking the current cell and the next cell.", time: "O(m * n)", space: "O(m)" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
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

export default function Problem1706Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The ball follows the cell it is in: a 1 sends it one column right, a -1 one column left.</p>
      <p>It gets stuck when the cell beside it sends it back, which forms a V, or when it reaches a wall.</p>
    </>}
  />
}
