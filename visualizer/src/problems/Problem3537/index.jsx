import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import SpecialGridView from './SpecialGridView'
import { buildTrace, parseInput, code, python, phases, inputLabel, complexity, examples, url } from './algorithm'
import { meta } from './meta'

const definition = { number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, inputLabel, complexity, examples, url }

const renderVisualStep = ({ run, step }) => <SpecialGridView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FillASpecialGrid() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisualStep}
    renderReasoning={() => <>
      <p>{meta.description}</p>
      <p>The comparison rule tells us how to share out the values. Four equal quadrants need four equal runs of consecutive values, and the rule forces their order: top-right lowest, then bottom-right, bottom-left and top-left.</p>
      <p>Every quadrant is then the same task on a smaller square with its own run of values, so the recursion ends at a single cell, which holds the one value it owns. Runs never overlap, so the rule holds at every level without any check in the code.</p>
    </>} />
}
