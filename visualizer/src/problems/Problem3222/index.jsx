import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the full pile of coins.' },
    { id: 'move', label: 'Turn', description: 'Take one 75-coin and four 10-coins, worth 115.' },
    { id: 'done', label: 'Complete', description: 'The player to move next has no legal turn.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Coin counts (JSON object with x and y)',
  url: 'https://leetcode.com/problems/find-the-winning-player-in-coin-game/',
  complexity: 'O(min(x, y / 4)) time and O(1) space. The visualization caps x at 40 and y at 80.',
  question: "Decide the winner of a coin game in which each turn removes a fixed set of coins from two piles.",
  approaches: [
    { name: "Parity of the number of turns", intuition: "Every legal turn costs the same counts, so the number of turns depends only on the piles and its parity decides the winner.", time: "O(min(x, y / 4))", space: "O(1)" },
  ],
  examples: [
    { label: 'Alice', input: '{"x":2,"y":7}' },
    { label: 'Bob', input: '{"x":4,"y":11}' },
    { label: 'Smallest start', input: '{"x":1,"y":1}' },
    { label: 'Largest values', input: '{"x":40,"y":80}' },
    { label: 'Equal values tie', input: '{"x":20,"y":20}' },
    { label: 'Long run: 37 by 73', input: '{"x":37,"y":73}' },
  ],
}

const renderVisualStep = ({ step }) => (
    <output aria-label="Coins remaining">{`75-coins left: ${step.x}, 10-coins left: ${step.y}, turns taken: ${step.turns}`}</output>
  )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function WinningPlayerCoinGame() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Every legal turn costs exactly one 75-coin and four 10-coins, so the number of turns depends only on the counts, and its parity decides the winner.</p>
  </>} />
}
