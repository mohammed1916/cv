import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1640',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with arr (distinct integers) and pieces (arrays whose lengths add up to arr length)',
  url: 'https://leetcode.com/problems/check-array-formation-through-concatenation/',
  question: "Given distinct values and a list of pieces, check whether the pieces can be joined in some order to form the array.",
  intuition: 'Each value appears once, so the value at the current position names the only piece that can go there. Match that whole piece, then move past it.',
  approaches: [
    { name: "Index by first value", intuition: "Map each piece's first value to its index, then walk the array one piece at a time.", time: "O(n + total length)", space: "O(n)" },
  ],
}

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

export default function Problem1640Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Each value appears once, so the piece that must come next is fixed by the value at the current position.</p>
      <p>Pieces keep their internal order: the walk must match each piece exactly before it moves past it.</p>
      <p><strong>Edge notes:</strong> a single piece either matches or fails, pieces can appear in any order, and a value that no piece starts with makes the answer false.</p>
    </>}
  />
}
