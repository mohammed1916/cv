import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the winner set to empty.' },
    { id: 'pick', label: 'Pick', description: 'Update the count for this player and color.' },
    { id: 'done', label: 'Complete', description: 'Return the number of winners.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "n" and "pick" ([player, color] pairs), JSON',
  url: 'https://leetcode.com/problems/find-the-number-of-winning-players/',
  complexity: 'O(p) time for p picks with a hash map. The visualization caps input at 20 picks.',
  question: "Count the players who have won a ball game where player i wins by collecting i plus one balls of one colour.",
  approaches: [
    { name: "Count per player and colour", intuition: "Each pick is compared with the count needed by its player for its colour, using a hash map.", time: "O(p)", space: "O(p)" },
  ],
  examples: [
    { label: 'Four players, five picks', input: '{"n":4,"pick":[[0,3],[1,3],[2,1],[3,3],[0,2]]}' },
    { label: 'Three players, same color', input: '{"n":3,"pick":[[1,4],[1,4],[0,4],[2,9]]}' },
    { label: 'Smallest game', input: '{"n":2,"pick":[[0,0]]}' },
    { label: 'Tie between two players', input: '{"n":3,"pick":[[0,1],[1,1],[2,1]]}' },
    { label: 'Largest player count', input: '{"n":6,"pick":[[5,10]]}' },
    { label: 'Long run: 20 picks', input: '{"n":6,"pick":[[2,9],[3,7],[2,6],[4,2],[1,2],[3,3],[5,9],[0,7],[4,2],[4,3],[0,1],[0,10],[5,0],[0,4],[3,8],[5,0],[0,5],[3,9],[4,1],[4,8]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label='Picks (player:color)' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindTheNumberOfWinningPlayers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Player i needs i + 1 balls of one color, so each pick is compared with the count for its player and color.</p>
    <p>Once a player wins, further picks cannot change the answer, but the loop still records them in the set.</p>
  </>} />
}
