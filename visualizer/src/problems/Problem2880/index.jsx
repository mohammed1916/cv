import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import SelectionView from './SelectionView'
import { buildTrace, parseInput, code, python, phases, inputLabel, complexity, examples, url } from './algorithm'
import { meta } from './meta'
import edgeCaseData from './edgeCaseData.json'

const definition = { number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, inputLabel, complexity, examples, url }

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <SelectionView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function SelectData() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderStep}
    renderReasoning={() => <>
      <p>{meta.description}</p>
      <p>Comparing a whole column with 101 produces a column of True and False. Indexing the table with that column removes rows, and indexing it with a list of names removes columns.</p>
      <p>The two steps are independent, so student_id can be used for the comparison and still be left out of the answer. If no id matches, the answer is an empty table, not an error.</p>
    </>} />
}
