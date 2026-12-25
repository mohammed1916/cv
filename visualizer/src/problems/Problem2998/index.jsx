import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import DistanceLayers from './DistanceLayers'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Put x in the queue at distance 0.' },
    { id: 'visit', label: 'Expand', description: 'Take the next value and list the values one operation away.' },
    { id: 'found', label: 'Found', description: 'The value y has been reached at its smallest distance.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest operations.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with x and y (1 to 200 each)',
  url: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/',
  complexity: 'O(L) time for a search over L bounded values, where L is about 10 times the larger input. The visualization caps x and y at 200.',
  question: "Find the fewest operations that turn x into y using division or adjustment by one.",
  approaches: [
    { name: "BFS over bounded integers", intuition: "Run a breadth-first search from x over a bounded range, using the allowed operations as edges.", time: "O(L)", space: "O(L)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"x":18,"y":7}' },
    { label: 'Example 2', input: '{"x":9,"y":20}' },
    { label: "Smallest pair", input: '{"x":1,"y":1}' },
    { label: "Equal large values", input: '{"x":200,"y":200}' },
    { label: "Extreme pair", input: '{"x":200,"y":1}' },
    { label: "Long run: near the cap", input: '{"x":200,"y":199}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <dl aria-label="Search state">
      <dt>Target y</dt><dd>{run.input.y}</dd>
      <dt>Current value</dt><dd>{step.value ?? '-'}</dd>
      <dt>Operations so far</dt><dd>{step.distance ?? '-'}</dd>
      <dt>Waiting in queue</dt><dd>{step.queued}</dd>
    </dl>
    {step.seen && <DistanceLayers seen={step.seen} current={step.value} target={run.input.y} />}
    {step.moves && <output aria-label="Moves">{`Moves from here: ${step.moves.join(', ')}`}</output>}
    <output aria-label="Current step">{step.message}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function EqualWithOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each operation changes the value by one or divides it by 5 or 11, so a breadth-first search explores values in order of how many operations they need.</p>
    <p>The first time y is taken from the queue, its distance is the fewest operations. Values are kept inside a bounded range so the search finishes.</p>
  </>} />
}
