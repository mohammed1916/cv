import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'setup', label: 'Start', description: 'Player one starts as the active player.' },
    { id: 'swap', label: 'Swap', description: 'Odd points or a sixth game changes the active player.' },
    { id: 'score', label: 'Score', description: 'The active player gains the game points.' },
    { id: 'done', label: 'Result', description: 'Report the score difference.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums',
  url: 'https://leetcode.com/problems/find-the-score-difference-in-a-game/',
  complexity: 'One pass over the games, so O(n) time and O(1) extra space. The visual caps the list at 16 games.',
  question: "Find the score difference of a game in which the active player swaps according to the rules on each game.",
  approaches: [
    { name: "Simulate the games", intuition: "Track the active player and the scores while going through the games in order.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[2,3,4]}' },
    { label: 'Sixth game', input: '{"nums":[7,2,2,2,2,2]}' },
    { label: 'One value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[2,2,2]}' },
    { label: 'Largest values', input: '{"nums":[1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000]}' },
    { label: 'Long run: 16 values', input: '{"nums":[538,950,932,330,947,839,661,179,161,438,670,45,77,446,93,838]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Games" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.game ?? -1}
      roleAt={i => (i === step.game ? 'game' : '')} />
    <output aria-label="Scores">{`Player 1: ${step.score[0]} · Player 2: ${step.score[1]} · active: player ${step.active + 1}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindTheScoreDifferenceInAGame() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only one player scores at a time. An odd number flips who is active, and every sixth game flips it once more.</p>
    <p>The flips happen before the points are added, so the game's points go to whichever player is active after the flips.</p>
  </>} />
}
