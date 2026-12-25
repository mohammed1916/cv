import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Cost 0 is reached by zero digits.' },
    { id: 'fill', label: 'Fill costs', description: 'Find the most digits that reach each total cost.' },
    { id: 'build', label: 'Build', description: 'Choose the largest digit that keeps the length on track.' },
    { id: 'done', label: 'Complete', description: 'Report the largest integer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: cost (nine integers for digits 1-9) and target',
  url: 'https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/',
  complexity: 'O(9 * target) time and O(target) space. The visualization caps target at 15.',
  question: "Form the largest number from digit costs that adds up exactly to a target.",
  approaches: [
    { name: "Dynamic programming on cost", intuition: "Store the best digit string for each cost, then take the largest.", time: "O(9 target)", space: "O(target)" },
  ],
  examples: [
    { label: 'Varied digit costs', input: '{"cost":[2,7,4,9,1,6,3,8,5],"target":12}' },
    { label: 'Impossible', input: '{"cost":[2,4,6,2,4,6,4,4,4],"target":5}' },
    { label: 'Cheapest digit, target 1', input: '{"cost":[1,1,1,1,1,1,1,1,1],"target":1}' },
    { label: 'Equal costs', input: '{"cost":[2,2,2,2,2,2,2,2,2],"target":6}' },
    { label: 'Largest target 15', input: '{"cost":[9,1,9,1,9,1,9,1,9],"target":15}' },
    { label: 'Long run: target 15', input: '{"cost":[5,3,2,3,3,4,1,7,5],"target":15}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <table aria-label="Most digits for each total cost">
      <thead><tr><th>Total cost</th>{run.input.cost && Array.from({ length: run.input.target + 1 }, (_, t) => <th key={t}>{t}</th>)}</tr></thead>
      <tbody><tr><th>Most digits</th>{step.length.map((value, t) => <td key={t} data-role={step.total === t ? 'active' : undefined}>{value < 0 ? '-' : value}</td>)}</tr></tbody>
    </table>
    <output aria-label="Digits chosen">{`Answer so far: ${step.digits || '(none)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LargestIntegerWithCost() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The largest integer has the most digits, so the length table is computed first. Then digits are chosen from 9 down, taking the first digit that keeps the remaining cost on a path of the right length.</p>
  </>} />
}
