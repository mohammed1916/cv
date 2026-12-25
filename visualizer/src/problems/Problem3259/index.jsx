import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Hour 0', description: 'Start on either drink.' },
    { id: 'hour', label: 'Hour', description: 'Compare staying on a drink with switching after one idle hour.' },
    { id: 'done', label: 'Complete', description: 'Report the best ending.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with energy_drink_a and energy_drink_b (equal-length arrays of 1 to 10)',
  url: 'https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 8 hours.',
  question: "Two energy drinks give boosts per hour; a drink that is switched off costs one hour of boost, and the task is to maximise total energy over the available hours.",
  approaches: [
    { name: "Dynamic programming over hours", intuition: "At each hour, keep the best energy for each drink being in use, and add the next hour's boost to whichever drink is active.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Stay on B', input: '{"energy_drink_a":[1,3,1],"energy_drink_b":[3,1,1]}' },
    { label: 'Switch once', input: '{"energy_drink_a":[4,1,1],"energy_drink_b":[1,1,3]}' },
    { label: 'Single hour', input: '{"energy_drink_a":[5],"energy_drink_b":[3]}' },
    { label: 'Equal drinks tie', input: '{"energy_drink_a":[2,2,2],"energy_drink_b":[2,2,2]}' },
    { label: 'Largest allowed length', input: '{"energy_drink_a":[10,10,10,10,10,10,10,10],"energy_drink_b":[1,1,1,1,1,1,1,1]}' },
    { label: 'Long run: eight generated hours', input: '{"energy_drink_a":[9,4,1,4,3,10,3,10],"energy_drink_b":[5,4,5,8,9,2,1,10]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <>
    <DPTable title="best energy ending on each drink" values={[step.a, step.b]} rowLabels={['A', 'B']}
      activeCell={step.hour > 0 ? { row: 0, column: step.hour } : null} />
    <output aria-label="Status">{step.message}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function TwoDrinks() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Staying on a drink adds its energy to the previous hour. Switching skips the hour in between, so the switch looks two hours back.</p>
  </>} />
}
