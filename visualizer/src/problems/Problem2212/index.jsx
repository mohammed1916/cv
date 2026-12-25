import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import SectionsView from './SectionsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2212',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with numArrows and aliceArrows (12 counts that sum to numArrows)',
  url: 'https://leetcode.com/problems/maximum-points-in-an-archery-competition/',
  complexity: 'O(12 * numArrows) time with the knapsack table and O(12 * numArrows) space for the choices. The page caps numArrows at 12.',
  question: "Choose how many arrows Bob fires into each archery section to maximise his points, given Alice's arrow counts and his total arrows.",
  approaches: [
    { name: "Bitmask over sections", intuition: "Each section is either won or lost; try every subset of sections, spend the minimum arrows to win them, and keep the best total.", time: "O(2^12 * 12)", space: "O(12)" },
  ],
  examples: [
    { label: 'One arrow, top section unguarded', input: JSON.stringify(edgeExamples.oneArrow) },
    { label: 'Six arrows, every one spent', input: JSON.stringify(edgeExamples.everySpent) },
    { label: 'Two arrows, equal prices', input: JSON.stringify(edgeExamples.equalCost) },
    { label: 'Twelve arrows, all in section 0', input: JSON.stringify(edgeExamples.allInZero) },
    { label: 'Seven arrows, mixed counts', input: JSON.stringify(edgeExamples.mixed) },
    { label: 'Three arrows, top section too dear', input: JSON.stringify(edgeExamples.unaffordableTop) },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SectionsView run={run} step={step} />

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

export default function Problem2212Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
