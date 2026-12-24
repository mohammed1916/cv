import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  number: '1641',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Integer n from 1 to 50 (string length)',
  url: 'https://leetcode.com/problems/count-sorted-vowel-strings/',
  question: "Count sorted strings of a given length built from five vowels.",
  approaches: [
    { name: "Length-by-length DP", intuition: "Extend strings one position at a time, keeping counts per last vowel.", time: "O(n * 5)", space: "O(5)" },
    { name: "Stars and bars", intuition: "Choose the separators with a binomial coefficient.", time: "O(1)", space: "O(1)" },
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

export default function Problem1641Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>A sorted string is decided by its last vowel. Ending at vowel v means the previous letter is any vowel up to v.</p>
      <p>So each column of the next row is the running sum of the current row up to that vowel.</p>
      <p><strong>Edge notes:</strong> length one and length two give the small base counts, and the upper bound is still a single pass over the lengths.</p>
    </>}
  />
}
