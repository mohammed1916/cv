import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1705',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with apples and days: equal-length arrays (apples[i] grow on day i and rot after days[i] days)',
  url: 'https://leetcode.com/problems/maximum-number-of-eaten-apples/',
  question: "Apples grow each day and expire; you can eat at most one apple per day. Find the most apples you can eat.",
  approaches: [
    { name: "Min-heap by expiry", intuition: "Each day add new apples to a heap keyed by expiry, eat the one expiring soonest, and drop expired ones.", time: "O(n log n)", space: "O(n)" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <View run={run} step={step} />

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

export default function Problem1705Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Eating the apple that rots soonest never wastes anything, so each day the earliest-rotting fresh batch is eaten.</p>
      <p>Batches that have rotted are dropped first, so the top of the heap is always an apple that is still fresh.</p>
    </>}
  />
}
