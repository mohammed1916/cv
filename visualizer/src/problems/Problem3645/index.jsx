import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Nothing is activated yet.' },
    { id: 'activate', label: 'Activate', description: 'Activate one element and apply the kills.' },
    { id: 'done', label: 'Result', description: 'Report the best total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with value and limit (same length, up to 8 elements)',
  url: 'https://leetcode.com/problems/maximum-total-from-optimal-activation-order/description/',
  complexity: 'Teaching search over activation states: at most 2^n activated sets times the possible maximum counts, memoized.',
  question: "Find the largest total from an activation order, where each activation depends on the earlier ones.",
  approaches: [
    { name: "Memoised search over sets", intuition: "Search over activated sets with memoisation, and combine the best maximum count for each.", time: "O(2^n * n)", space: "O(2^n)" },
  ],
  examples: [
    { label: 'Invented example', input: '{"value":[4,6,2],"limit":[1,3,2]}' },
    { label: 'Single element', input: '{"value":[7],"limit":[1]}' },
    { label: 'Single element', input: '{"value":[1],"limit":[1]}' },
    { label: 'Equal elements', input: '{"value":[5,5,5],"limit":[2,2,2]}' },
    { label: 'Largest values and limits', input: '{"value":[100,1,100,1,100,1,100,1],"limit":[10,1,10,1,10,1,10,1]}' },
    { label: 'Long run: 8 elements', input: '{"value":[23,24,91,47,70,87,12,66],"limit":[8,6,2,7,3,8,3,6]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="value" length={run.input.value.length} valueAt={i => `${run.input.value[i]} / limit ${run.input.limit[i]}`}
    active={step.index >= 0 ? step.index : -1}
    roleAt={i => step.dead.includes(i) ? 'inactive' : step.activeSet.includes(i) ? 'active' : ''} />
  <output aria-label="Running total">{`total ${step.total}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumTotalFromOptimalActivationOrder() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Once the active count reaches an element's limit, that element can never be activated, so only the largest count seen so far matters for the future.</p>
    <p>Memoizing on (activated set, largest count) reuses every equivalent state across the search.</p>
    <p>This teaching model is knowledge-derived and not verified against the official judge.</p>
  </>} />
}
