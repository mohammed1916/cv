import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import LeagueView from './LeagueView'
import { buildTrace, parseInput, code, sql, python, phases, inputLabel, complexity, examples, url } from './algorithm'
import { meta } from './meta'

const definition = { number: meta.number, phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel, complexity, examples, url }

const renderVisualStep = ({ step }) => <LeagueView step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PremierLeagueTableRankingII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep}
   
    renderReasoning={() => <>
      <p>{meta.description}</p>
      <p>Tiers are decided from the position, not from the row number. RANK gives every tied team the position of the first of them, then skips ahead, so a team tied across a cutoff has the same position as a team inside it and stays in the higher tier.</p>
      <p>The cutoffs are the ceilings of one third and two thirds of the league, so rounding also favours the higher tiers. If everyone is level, everyone is at position 1 and in Tier 1, leaving the other tiers empty.</p>
    </>} />
}
