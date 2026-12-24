import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

// The trace and the edge-case panel both draw with the same view.
const renderVisual = ({ run, step }) => <View run={run} step={step} />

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

const definition = {
  number: '1716',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Integer n of days, from 1 to 1000',
  url: 'https://leetcode.com/problems/calculate-money-in-leetcode-bank/',
  question: "Calculate the total money saved in a bank over n days when the daily deposit grows by one each day and resets each Monday.",
  intuition: 'Each week is a staircase that starts at the week number. Adding the days one by one gives the total, and Monday restarts the staircase one level higher.',
  approaches: [
    { name: "Simulate day by day", intuition: "Add each day's deposit, resetting the base each Monday.", time: "O(n)", space: "O(1)" },
  ],
}

export default function Problem1716Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Within a week the deposits rise by one each day. Each new week starts one higher than the Monday before.</p>
      <p>So day i deposits the week number plus the weekday offset plus one, and the total is their sum.</p>
    </>}
  />
}
