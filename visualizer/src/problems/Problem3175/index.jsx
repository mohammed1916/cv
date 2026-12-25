import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Player 0 is champion and the others wait in line.' },
    { id: 'game', label: 'Game', description: 'The stronger player wins; the loser goes to the back.' },
    { id: 'done', label: 'Complete', description: 'Report the player who reached k wins in a row.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with skills (distinct) and k',
  url: 'https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/',
  complexity: 'O(n * k) games, since the strongest player must win within n rounds. The visualization caps n at 12 and k at 20.',
  question: "Find the first player to win k games in a row when players queue up and the stronger player wins each game.",
  approaches: [
    { name: "Simulate the queue", intuition: "The first two players play, the stronger stays at the front, and the loser goes to the back.", time: "O(n * k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four distinct skills', input: '{"skills":[12,40,25,8],"k":2}' },
    { label: 'Three players, k three', input: '{"skills":[70,15,44],"k":3}' },
    { label: "Two players", input: "{\"skills\": [5, 9], \"k\": 1}" },
    { label: "Largest k", input: "{\"skills\": [1, 50, 100], \"k\": 20}" },
    { label: "Long run: 12 players", input: "{\"skills\": [4, 88, 17, 63, 29, 91, 2, 57, 36, 74, 13, 99], \"k\": 5}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Skill levels by player" length={run.input.skills.length} valueAt={i => run.input.skills[i]}
      active={step.champion} roleAt={i => (i === step.challenger ? 'challenger' : '')} />
    <output aria-label="Queue">{`Champion ${step.champion}, streak ${step.streak} of ${run.input.k}, queue ${step.queue.join(' ') || 'empty'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FirstToWinKInRow() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The first two players in line play, and the stronger one stays at the front while the loser goes to the back of the queue.</p>
    <p>Since the strongest player never loses, a streak of k is always reached, so the loop always ends.</p>
  </>} />
}
