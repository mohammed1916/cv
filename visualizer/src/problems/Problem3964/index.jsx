import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3964,
  phases: [
    { id: 'start', label: 'Existing light', description: 'Mark what the given bulbs already light.' },
    { id: 'place', label: 'Extra bulb', description: 'The leftmost dark position gets an extra bulb one step to its right.' },
    { id: 'done', label: 'Return', description: 'Report the number of extra bulbs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"lights": [...]}',
  url: 'https://leetcode.doocs.org/en/lc/3964/',
  complexity: 'O(n) time and O(n) extra space. The visualization caps the road at 8 positions.',
  question: "Place the fewest bulbs along a road so every position is lit, each bulb lighting its own position and reach beyond it.",
  approaches: [
    { name: "Greedy leftmost unlit position", intuition: "Find the leftmost unlit position and place a bulb one step to its right, lighting it and the most ground beyond.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"lights":[0,0,0,0]}' },
    { label: 'Example 2', input: '{"lights":[0,0,0,2,0]}' },
    { label: "Single position", input: '{"lights":[1]}' },
    { label: "Equal lights", input: '{"lights":[2,2,2,2]}' },
    { label: "Maximum light values", input: '{"lights":[8,8,8,8,8,8,8,8]}' },
    { label: "Long run: 8 positions", input: '{"lights":[6,7,0,3,2,4,8,2]}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Lit positions" length={run.input.lights.length} valueAt={j => (step.lit[j] ? 'lit' : 'dark')} active={step.p} />
    <output aria-label="Extra bulbs">{`Extra bulbs so far: ${step.extra}. ${step.message}`}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function MinimumLights() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>The leftmost dark position can only be lit by a bulb at most one step to its right, and placing it there lights the most ground beyond.</p>
    <p>Each extra bulb covers three positions, so this greedy choice is optimal.</p>
  </>} />
}
