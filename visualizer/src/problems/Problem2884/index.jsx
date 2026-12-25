import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import SalaryColumnView from './SalaryColumnView'
import { buildTrace, parseInput, code, python, phases, inputLabel, complexity, examples } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  question: "Double every salary in a table while keeping the other columns and rows unchanged.",
  approaches: [
    { name: "Assign a doubled column", intuition: "Replace the salary column with twice its values in place.", time: "O(n)", space: "O(n)" },
    { name: "Row-by-row update", intuition: "Update each row's salary as it is visited.", time: "O(n)", space: "O(1) extra" },
  ],
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python, inputLabel, complexity, examples,
  url: `https://leetcode.com/problems/${meta.slug}/`,
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <SalaryColumnView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function ModifyColumns() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>A column assignment replaces one column and leaves every other column alone, so names and row positions cannot drift.</p>
    <p>Each new value depends only on the old value in the same row. Two employees sharing a name stay separate because rows are matched by position, not by name.</p>
  </>} />
}
