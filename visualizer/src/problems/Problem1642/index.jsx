import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1642',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with heights (building heights), bricks and ladders',
  url: 'https://leetcode.com/problems/furthest-building-you-can-reach/',
  question: "Given building heights and limited bricks and ladders, find the furthest building you can reach by climbing.",
  approaches: [
    { name: "Ladders on the largest climbs", intuition: "Use ladders on the biggest climbs so far and pay bricks for the rest, tracked with a min-heap.", time: "O(n log n)", space: "O(ladders)" },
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

export default function Problem1642Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Ladders are best spent on the biggest climbs, but we only learn the biggest climbs as we walk.</p>
      <p>Keep the climbs covered by ladders in a min-heap. When there are too many, the smallest one pays bricks.</p>
      <p><strong>Edge notes:</strong> with no bricks and no ladders you stop at the first climb, and flat ground costs nothing.</p>
    </>}
  />
}
