import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2162',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with startAt, moveCost, pushCost and targetSeconds',
  url: 'https://leetcode.com/problems/minimum-cost-to-set-cooking-time/',
  complexity: 'O(100) candidates, each with at most four digits; O(1) time and space.',
  question: "Find the lowest cost of entering digits on a microwave so that the display shows a given cooking time.",
  approaches: [
    { name: "Try every valid minutes and seconds pair", intuition: "Each target time has a small set of minute and second pairs that produce it; compare the digit cost of each.", time: "O(1)", space: "O(1)" },
  ],
  // Authored teaching inputs, not copied from the problem statement.
  examples: [
    { label: 'Ninety seconds', input: JSON.stringify(edgeExamples.seconds90) },
    { label: 'Seconds above 59', input: JSON.stringify(edgeExamples.seconds119) },
    { label: 'Leading zeros are not typed', input: JSON.stringify(edgeExamples.leadingZero) },
    { label: 'Repeated digits', input: JSON.stringify(edgeExamples.repeated) },
    { label: 'One second', input: JSON.stringify(edgeExamples.tiny) },
    { label: 'Largest target time', input: JSON.stringify(edgeExamples.large) },
  ],
}

const renderVisual = ({ step }) => (
        <RecordStateTable label="Ways to show the target time" columns={['minutes', 'seconds', 'digits', 'cost']} rows={step.rows} activeRow={step.rows.length - 1} />
      )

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

export default function Problem2162Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Each valid minute and second split of the duration is priced by counting the finger moves needed to type its digits.</p>}
    />
  )
}
