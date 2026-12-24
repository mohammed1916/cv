import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1698',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON string of lowercase letters',
  url: 'https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/',
  question: "Count the distinct substrings of a string.",
  approaches: [
    { name: "Sorted suffixes", intuition: "Sort the suffixes; each suffix adds the prefix lengths not shared with the suffix before it.", time: "O(n^2 log n)", space: "O(n^2)" },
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

export default function Problem1698Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Every substring is a prefix of some suffix. Counting prefixes of all suffixes counts each substring once per place it starts.</p>
      <p>Neighbouring suffixes in sorted order share a prefix; that shared part was already counted by the earlier suffix, so it is subtracted.</p>
    </>}
  />
}
