import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1702',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON string of 0s and 1s',
  url: 'https://leetcode.com/problems/maximum-binary-string-after-change/',
  question: "Apply zero-to-one-and-one-zero moves to a binary string to get the lexicographically largest result.",
  intuition: 'Keep the leading ones, then merge all zeros into one zero and push it as far right as it can go. Its position is first + zeros - 1.',
  approaches: [
    { name: "Gather zeros in one place", intuition: "Keep the leading ones, then move all zeros to the right and merge them into a single zero just after the leading ones.", time: "O(n)", space: "O(n)" },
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

export default function Problem1702Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Operation 1 turns "00" into "10", and operation 2 turns "10" into "01", sliding a one right past a zero. Zeros can be merged and pushed to the right.</p>
      <p>All zeros end up as one zero, and the largest result puts it as far right as possible: at first + zeros - 1.</p>
    </>}
  />
}
