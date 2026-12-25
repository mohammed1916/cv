import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import RemainderFlowView from './RemainderFlowView'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases, examples, complexity, inputLabel } from './algorithm'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python, inputLabel, complexity, examples,
  url: `https://leetcode.com/problems/${meta.slug}/`,
}

const renderVisualStep = ({ run, step }) => <RemainderFlowView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindXValueOfArrayI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Removing a prefix and a suffix always leaves one contiguous block, and each block comes from exactly one choice. So the task is to count blocks by the remainder of their product.</p>
    <p>A block's next remainder depends only on its current remainder and the value added, not on its members. Blocks sharing a remainder can therefore be moved together as a single count.</p>
    <p>k is at most 5, so each value needs only a handful of moves, however long the array is. The listed blocks are for teaching; the algorithm keeps only the counts.</p>
  </>} />
}
