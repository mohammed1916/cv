import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyGuide from './storyGuide.json'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1694',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Phone number as a JSON string of digits, spaces and dashes',
  url: 'https://leetcode.com/problems/reformat-phone-number/',
  question: "Remove spaces and dashes from a phone number and group the digits into blocks of up to three.",
  approaches: [
    { name: "Greedy blocks", intuition: "Take blocks of three while more than four digits remain, then split the tail into a block of two and a block of two or three.", time: "O(n)", space: "O(n)" },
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

export default function Problem1694Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    storyguide={storyGuide}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Separators are discarded first, so the blocks are cut only from the digits.</p>
      <p>Blocks of three are cut while more than four digits remain, which leaves a tail of 2, 3 or 4 digits that is handled as a special case.</p>
    </>}
  />
}
