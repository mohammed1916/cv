import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read both tanks and zero the distance.' },
    { id: 'burn', label: 'Burn 5 liters', description: 'Drive 50 km and refill one liter if the auxiliary tank has fuel.' },
    { id: 'done', label: 'Complete', description: 'Add the leftover liters at 10 km each.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with mainTank and additionalTank',
  url: 'https://leetcode.com/problems/total-distance-traveled/',
  complexity: 'O(mainTank) time with a constant-size state. The visualization caps each tank at 100 liters.',
  question: "Given two fuel tanks, simulate travel where each litre used moves the car, and an extra litre is moved from the auxiliary tank every fixed distance; return the total distance.",
  approaches: [
    { name: "Simulate in steps", intuition: "Subtract fuel one step at a time and transfer from the auxiliary tank when the main tank hits multiples of five.", time: "O(mainTank)", space: "O(1)" },
  ],
  examples: [
    { label: 'Fifteen liters, four spare', input: '{"mainTank":15,"additionalTank":4}' },
    { label: 'Nine liters, no auxiliary', input: '{"mainTank":9,"additionalTank":0}' },
    { label: 'No extra fuel', input: '{"mainTank":7,"additionalTank":0}' },
    { label: 'Equal tanks', input: '{"mainTank":10,"additionalTank":10}' },
    { label: 'Largest tanks', input: '{"mainTank":100,"additionalTank":100}' },
    { label: 'Mid-sized tanks', input: '{"mainTank":50,"additionalTank":3}' },
  ],
}

const renderVisual = ({ step }) => <>
    <output aria-label="Tanks">{`Main tank ${step.main} L, auxiliary tank ${step.extra} L, distance ${step.distance} km`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function TotalDistance() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Every five liters burned in the main tank earns a liter from the auxiliary tank, if one is left. The loop runs once per five liters, so the transfer rule is applied at the right moments.</p>
    <p>Whatever is left in the main tank afterwards is driven at 10 km per liter.</p>
  </>} />
}
