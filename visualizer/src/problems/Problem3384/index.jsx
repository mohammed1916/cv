import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import PassBoardView from './PassBoardView'
import { buildTrace, parseInput, code, sql, python, phases, inputLabel, complexity, examples } from './algorithm'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel, complexity, examples,
  url: `https://leetcode.com/problems/${meta.slug}/`,
}

const renderVisualStep = ({ run, step }) => <PassBoardView run={run} step={step} />


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TeamDominanceByPassSuccess() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The Teams table must be joined twice: once to name the sender's team and once to name the receiver's. Comparing those two names is the whole score rule.</p>
    <p>The points belong to the sender's team, so an interception lowers the passer's score and does nothing for the side that took the ball.</p>
    <p>Grouping only creates a row for a pair that has at least one pass, so a side that never passes in a half is absent from the report instead of showing 0.</p>
  </>} />
}
