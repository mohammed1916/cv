import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ZigzagView from './ZigzagView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3993',
  phases: [
    { id: 'start', label: 'Setup', description: 'Read the start value, length and largest step.' },
    { id: 'pattern', label: 'Pattern', description: 'Choose which direction the zigzag opens with.' },
    { id: 'up', label: 'Up', description: 'Climb by the largest allowed step.' },
    { id: 'down', label: 'Down', description: 'Drop by the smallest allowed step.' },
    { id: 'done', label: 'Result', description: 'Report the highest value reached.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with start, n and m (e.g. {"start":5,"n":4,"m":3})',
  url: 'https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/',
  complexity: 'O(n) time and O(1) extra space with the simulation shown; the answer is also a closed form. The visualization caps n at 12.',
  question: "Zigzag up and down from a start value, climbing as far as each up move allows and dropping by the smallest amount on down moves; find the highest value.",
  approaches: [
    { name: "Greedy zigzag simulation", intuition: "Simulate the up and down moves greedily, climbing as far as allowed and dropping minimally.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four steps', input: '{"start":5,"n":4,"m":3}' },
    { label: 'Single element', input: '{"start":20,"n":1,"m":9}' },
    { label: 'Unit steps', input: '{"start":2,"n":5,"m":1}' },
    { label: "Single step", input: '{"start":1,"n":1,"m":1}' },
    { label: "Equal start and step", input: '{"start":10,"n":4,"m":10}' },
    { label: "Largest start and step", input: '{"start":50,"n":12,"m":20}' },
    { label: "Long run: 12 steps", input: '{"start":37,"n":12,"m":13}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ZigzagView run={run} step={step} />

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

export default function MaximumAlternatingValue() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>An up move can add up to m while a down move only needs to subtract 1, so each climb is as large as possible.</p>
    </>} />
}
