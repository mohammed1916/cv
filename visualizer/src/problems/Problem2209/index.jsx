import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import FloorView from './FloorView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2209',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with floor, numCarpets and carpetLen, e.g. {"floor":"1001011","numCarpets":2,"carpetLen":2}',
  url: 'https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/',
  complexity: 'O(n * numCarpets) time and space for the table. The page caps the floor at 12 tiles, carpets at 3 and carpet length at 4.',
  question: "Cover a row of tiles that contain white and black tiles with carpets so the number of visible white tiles is as small as possible.",
  approaches: [
    { name: "Dynamic programming over tiles and carpets used", intuition: "For each prefix and carpet count, keep the fewest white tiles left visible; a carpet covers a run of tiles.", time: "O(n * k)", space: "O(n * k)" },
  ],
  examples: [
    { label: 'Mixed floor', input: '{"floor":"1001011","numCarpets":2,"carpetLen":2}' },
    { label: 'Carpet covers a white run', input: '{"floor":"0110","numCarpets":1,"carpetLen":2}' },
    { label: 'No carpets', input: '{"floor":"1011","numCarpets":0,"carpetLen":2}' },
    { label: 'Overlapping carpets', input: '{"floor":"10111","numCarpets":2,"carpetLen":3}' },
    { label: 'Longer floor', input: '{"floor":"110010110100","numCarpets":2,"carpetLen":3}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <FloorView run={run} step={step} />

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

export default function Problem2209Visualizer() {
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
