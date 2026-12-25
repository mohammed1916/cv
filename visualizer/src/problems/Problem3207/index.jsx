import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sorted', description: 'Order the enemies from cheapest to dearest.' },
    { id: 'point', label: 'Point', description: 'Spend energy on the cheapest unmarked enemy.' },
    { id: 'mark', label: 'Mark', description: 'Mark the largest enemy to regain its energy.' },
    { id: 'done', label: 'Result', description: 'No remaining move adds a point.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with enemies (list of energies) and energy',
  url: 'https://leetcode.com/problems/maximum-points-after-enemy-battles/',
  complexity: 'O(n log n) time for the sort; the loop moves two pointers across the sorted list.',
  question: "Find the maximum points you can gain by spending energy on enemies and marking them, where an enemy can be marked only after earning a point.",
  approaches: [
    { name: "Greedy with two pointers", intuition: "Pay for the cheapest enemy to gain points, and mark the strongest enemies only when stuck.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Invented example', input: '{"enemies":[5,1,4],"energy":4}' },
    { label: 'Single enemy', input: '{"enemies":[6],"energy":13}' },
    { label: 'One enemy, no energy', input: '{"enemies":[1],"energy":0}' },
    { label: 'Equal enemies with exact energy', input: '{"enemies":[3,3,3,3],"energy":6}' },
    { label: 'Largest values and energy', input: '{"enemies":[20,20,20,20,20,20,20,20],"energy":40}' },
    { label: 'Long run: 8 enemies', input: '{"enemies":[18,7,3,18,20,18,16,11],"energy":37}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="sorted energies" length={run.input.enemies.length} valueAt={i => [...run.input.enemies].sort((a, b) => a - b)[i]}
      active={step.low ?? -1} roleAt={i => (i === step.low ? 'cheapest' : i === step.high && step.high !== step.low ? 'largest' : '')} />
    <output aria-label="Energy and points">{`points = ${step.points ?? 0}, energy = ${step.energy ?? run.input.energy}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumPointsAfterEnemyBattles() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Points are gained by paying the cheapest unmarked enemy. Marking an enemy is the only way to gain energy, and it requires at least one point first.</p>
    <p>So the loop spends energy on points whenever it can, and marks from the top of the sorted list only when stuck.</p>
  </>} />
}
