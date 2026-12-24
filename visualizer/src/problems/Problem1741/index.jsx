import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, sql, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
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
  number: '1741',
  parse: parseInput,
  build: buildTrace,
  code,
  sql,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of Employees rows: emp_id, event_day, in_time, out_time (minutes)',
  url: 'https://leetcode.com/problems/find-total-time-spent-by-each-employee/',
  question: "Find the total time each employee spent in the office on each day.",
  approaches: [
    { name: "Group and sum", intuition: "Group visits by employee and day and sum each out-minus-in duration.", time: "O(n)", space: "O(groups)" },
  ],
}

export default function Problem1741Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>An employee can enter and leave several times in a day. Each stay is out_time minus in_time.</p>
      <p>GROUP BY the employee and the day, then SUM the stays inside each group.</p>
    </>}
  />
}
