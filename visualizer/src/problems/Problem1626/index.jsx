import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1626',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples: edgeExamples.map(({ label, input }) => ({ label, input })),
  complexity,
  inputLabel: 'Object with scores and ages, equal-length arrays (1 to 12 players in this visual)',
  url: 'https://leetcode.com/problems/best-team-with-no-conflicts/',
  question: "Choose a team of players with the largest total score such that no younger player on the team has a higher score than an older one.",
  approaches: [
    { name: "Sort and extend", intuition: "Sort by age then score, and extend the best team ending at a compatible earlier player.", time: "O(n^2)", space: "O(n)" },
  ],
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

export default function Problem1626Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>After sorting by age, a team is conflict-free when its scores never drop as the players get older.</p>
      <p>The best team ending at a player is that player's score plus the best team ending at any earlier player with a score no higher.</p>
      <p><strong>Edge notes:</strong> a single player is a team, players of the same age never conflict, and the longest valid chain across ages sets the answer.</p>
    </>}
  />
}
