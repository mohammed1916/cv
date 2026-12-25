import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty table.' },
    { id: 'fill', label: 'Fill from right', description: 'Add this start’s energy to the best run k places ahead.' },
    { id: 'done', label: 'Complete', description: 'Report the largest total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with energy (integers -10 to 10) and k (jump length)',
  url: 'https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 12 entries.',
  question: "Choose a starting position in an energy array with jumps of a fixed size to maximise the total energy collected.",
  approaches: [
    { name: "Fill from the right", intuition: "Each position's best total is its energy plus the best total from the position k steps ahead.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six values, k four', input: '{"energy":[7,-2,4,-8,-1,6],"k":4}' },
    { label: 'All negative', input: '{"energy":[-2,-3,-1],"k":2}' },
    { label: "Single value", input: "{\"energy\":[4],\"k\":1}" },
    { label: "All negative energies", input: "{\"energy\":[-5,-1,-7],\"k\":1}" },
    { label: "Repeated values, step two", input: "{\"energy\":[3,-3,3,-3,3],\"k\":2}" },
    { label: "Long run: 12 values", input: "{\"energy\":[6,-4,9,0,-10,3,8,-2,5,-7,1,4],\"k\":3}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DPTable title="total[i]: energy collected from start i" values={[step.total]} rowLabels={['total']}
      activeCell={step.index >= 0 ? { row: 0, column: step.index } : null} />
    <p aria-label="Energies">{`energy: ${run.input.energy.join(', ')}; jump ${run.input.k}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MysticDungeon() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Starting at i collects energy[i] and then the same best outcome from i + k, so the table is filled from the right.</p>
  </>} />
}
