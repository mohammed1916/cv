import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1695',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of positive integers',
  url: 'https://leetcode.com/problems/maximum-erasure-value/',
  question: "Choose one contiguous block whose values are all different. Its score is the block's sum; find the largest score.",
  approaches: [
    { name: "Sliding window with a set", intuition: "Extend the right end while values are unique; shrink from the left past a duplicate.", time: "O(n)", space: "O(n)" },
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

export default function Problem1695Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The erased subarray must have distinct values, so it is a window [l, r] that is always valid.</p>
      <p>When a value repeats, l moves right until it is gone. The window sum is then compared with the best so far.</p>
    </>}
  />
}
