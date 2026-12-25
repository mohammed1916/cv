import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import SlotsView from './SlotsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2172',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with nums and slots, e.g. {"nums":[1,2,3,4,5,6],"slots":3}',
  url: 'https://leetcode.com/problems/maximum-and-sum-of-array/',
  complexity: 'O(2^(2k) * 2k) time over the unit masks, with k slots. The visualization caps slots at 3 and numbers at 6.',
  question: "Place numbers into slots, each slot holding at most two, so that the sum of each number's AND with its slot index is as large as possible.",
  approaches: [
    { name: "Bitmask DP over slot units", intuition: "Split each slot into two units; a bitmask records which units are filled, and each number is placed in order.", time: "O(n * 2^(2s))", space: "O(2^(2s))" },
  ],
  examples: [
    { label: 'Full slots', input: '{"nums":[1,2,3,4,5,6],"slots":3}' },
    { label: 'Spare room', input: '{"nums":[1,3,10,4,7,1],"slots":3}' },
    { label: 'One slot', input: '{"nums":[2,3],"slots":1}' },
    { label: 'One number, one slot', input: '{"nums":[5],"slots":1}' },
    { label: 'Equal numbers share a slot', input: '{"nums":[3,3],"slots":1}' },
    { label: 'No overlapping bits', input: '{"nums":[8],"slots":3}' },
    { label: 'Largest values, full slots', input: '{"nums":[15,15,15,15,15,15],"slots":3}' },
    { label: 'Long run: six numbers', input: '{"nums":[8,8,9,10,14,5],"slots":3}' },
  ],
}

const renderVisual = ({ run, step }) => <SlotsView run={run} step={step} />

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

export default function Problem2172Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Each slot occupancy is read as a base-three digit, so every state is a number and each available slot gives one transition.</p>}
    />
  )
}
