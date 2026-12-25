import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import MappingView from './MappingView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2191',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with mapping and nums, e.g. {"mapping":[8,3,4,0,2,1,3,5,7,6],"nums":[991,338,38]}',
  url: 'https://leetcode.com/problems/sort-the-jumbled-numbers/',
  complexity: 'O(n * d + n log n) time for n numbers with d digits each, and O(n) extra space. The page caps the list at 8 numbers below 100000.',
  question: "Sort numbers by their value after each digit is replaced by a mapping digit, keeping equal mapped values in their original order.",
  approaches: [
    { name: "Mapped key with stable sort", intuition: "Compute each number's mapped value digit by digit and sort by that key.", time: "O(n * d + n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Identity mapping', input: JSON.stringify(edgeExamples.identity) },
    { label: 'Zero maps to one', input: JSON.stringify(edgeExamples.zeroDigit) },
    { label: 'Equal mapped values', input: JSON.stringify(edgeExamples.equalMapped) },
    { label: 'Repeated values', input: JSON.stringify(edgeExamples.repeated) },
    { label: 'Leading mapped zero', input: JSON.stringify(edgeExamples.leadingZero) },
    { label: 'Largest value', input: JSON.stringify(edgeExamples.single) },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MappingView run={run} step={step} />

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

export default function Problem2191Visualizer() {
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
