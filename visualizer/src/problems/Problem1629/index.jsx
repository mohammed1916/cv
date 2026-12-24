import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'

const definition = {
  number: '1629',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with releaseTimes (strictly increasing) and keysPressed (one lowercase letter per release)',
  url: 'https://leetcode.com/problems/slowest-key/',
  question: "Given release times and the keys pressed, find the key that was held the longest, breaking ties with the larger key.",
  approaches: [
    { name: "Single scan", intuition: "Track the longest press so far, replacing it when a later press is longer or ties with a larger key.", time: "O(n)", space: "O(1)" },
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

export default function Problem1629Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>The first press lasts from time 0. Every later press lasts from the previous release to its own release.</p>
      <p>Only the longest duration matters, and ties are broken by the larger key letter.</p>
      <p><strong>Edge notes:</strong> a single press is the answer by itself, very long gaps still count the same way, and equal durations fall to the larger key.</p>
    </>}
  />
}
