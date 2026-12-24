import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1701',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of [arrival, time] pairs in arrival order',
  url: 'https://leetcode.com/problems/average-waiting-time/',
  question: "Compute the average waiting time for customers who arrive and wait for a chef to cook their order.",
  intuition: 'Treat the chef as one clock. Each order starts at the later of the clock and its arrival, and a late finish pushes every later order back.',
  approaches: [
    { name: "Simulation of the chef", intuition: "Track when the chef is free; each customer starts at the later of their arrival and the chef's free time.", time: "O(n)", space: "O(1)" },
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

export default function Problem1701Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Each order starts when the chef is free or when it arrives, whichever is later. Waiting runs from arrival to finish.</p>
      <p>Because the chef handles one order at a time, a late-finishing order pushes every later order back.</p>
    </>}
  />
}
