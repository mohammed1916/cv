import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

// The trace and the edge-case panel both draw with the same view.
const renderVisual = ({ run, step }) => <View run={run} step={step} />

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

const definition = {
  number: '1734',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of encoded values (even length, so the permutation length is odd)',
  url: 'https://leetcode.com/problems/decode-xored-permutation/',
  question: "Recover a permutation from the XOR of each adjacent pair.",
  approaches: [
    { name: "Odd positions, then chain", intuition: "The XOR of 1 through n with the odd-index encoded values gives the first element; chain XOR to get the rest.", time: "O(n)", space: "O(n)" },
  ],
}

export default function Problem1734Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>XOR of a whole permutation of 1 to n is fixed. Pairing neighbours cancels every value except the first and last.</p>
      <p>Taking the odd-positioned encoded values gives everything except perm[0], so perm[0] follows from the total.</p>
    </>}
  />
}
