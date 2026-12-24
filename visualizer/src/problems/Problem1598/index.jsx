import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  question: "Find the depth of the current folder after a list of crawler log operations.",
  intuition: 'Track one number: a child entry adds one level, "./" changes nothing, and "../" removes one level but never goes above the main folder.',
  approaches: [
    { name: "Depth counter", intuition: "Move down for a child folder, up for the parent, and stay for the root.", time: "O(n)", space: "O(1)" },
  ],
  number: '1598',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of log entries: "x/" enters, "../" goes up, "./" stays',
  url: 'https://leetcode.com/problems/crawler-log-folder/',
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

export default function Problem1598Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Only the depth matters: the answer is how far the folder is from the main folder.</p>
      <p>"../" can never go above the main folder, so depth never drops below 0.</p>
    </>}
  />
}
