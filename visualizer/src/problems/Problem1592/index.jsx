import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  question: "Rearrange the spaces between words so that the gaps are as equal as possible.",
  approaches: [
    { name: "Count spaces and share them", intuition: "Count the spaces, share them equally between the gaps and put the remainder at the end.", time: "O(n)", space: "O(n)" },
  ],
  number: '1592',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Text of lowercase letters and spaces, with at least one word',
  url: 'https://leetcode.com/problems/rearrange-spaces-between-words/',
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

export default function Problem1592Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The words are fixed; only the spaces can move, so the question is how to share them.</p>
      <p>Equal gaps are the total spaces divided by the number of gaps. The remainder is placed at the end.</p>
      <p>A single word has no gaps, so every space trails it.</p>
    </>}
  />
}
