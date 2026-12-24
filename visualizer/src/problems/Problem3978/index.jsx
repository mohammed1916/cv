import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import UniqueMiddleView from './UniqueMiddleView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3978',
  phases: [
    { id: 'start', label: 'Middle', description: 'Locate the middle index and its target value.' },
    { id: 'scan', label: 'Count', description: 'Compare each slot with the target.' },
    { id: 'done', label: 'Result', description: 'Report whether the target is unique.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Odd-length array of integers (e.g. [5, 2, 8, 3, 9])',
  url: 'https://leetcode.com/problems/unique-middle-element/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the array at 15 values.',
  question: "Check whether the centre value of an odd-length list appears exactly once.",
  approaches: [
    { name: "Count the middle value", intuition: "Take the centre slot and count how often its value appears.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Unique middle', input: '[5,2,8,3,9]' },
    { label: 'Repeated middle', input: '[6,6,6]' },
    { label: 'Single value', input: '[7]' },
    { label: "Single element", input: '[42]' },
    { label: "Equal values around the middle", input: '[9,4,9]' },
    { label: "Alternating extremes", input: '[100,1,100,1,100]' },
    { label: "Long run: 15 values", input: '[78,10,59,92,59,2,1,10,18,12,72,93,57,22,30]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <UniqueMiddleView run={run} step={step} />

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

export default function UniqueMiddleElement() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>The middle slot is fixed by the length, so one pass over the array settles whether its value repeats.</p>
    </>} />
}
