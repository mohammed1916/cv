import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RoadView from './RoadView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2211',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Car directions as letters L, R and S, e.g. RLRSLL',
  url: 'https://leetcode.com/problems/count-collisions-on-a-road/',
  complexity: 'O(n) time and O(1) extra space. The page caps the road at 16 cars.',
  question: "Count the collisions on a road where cars move left or right at the same speed.",
  approaches: [
    { name: "Count cars that cannot escape", intuition: "Leftward cars at the start and rightward cars at the end drive away with no collision; every other moving car collides once.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed road', input: 'RSLRLLS' },
    { label: 'Leading left cars', input: 'LLSRR' },
    { label: 'All stationary', input: 'SSSS' },
    { label: 'Single right car', input: 'R' },
    { label: 'Same direction', input: 'RRRRRR' },
    { label: 'Long run: 16 cars', input: 'LRSLRSRLLRSSRLRL' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <RoadView run={run} step={step} />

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

export default function Problem2211Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
