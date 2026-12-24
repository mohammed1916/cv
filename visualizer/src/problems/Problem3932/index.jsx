import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3932,
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the count for the range.' },
    { id: 'hit', label: 'In range', description: 'This power lies inside the range and is counted.' },
    { id: 'skip', label: 'Below range', description: 'This power is still below l, so it is not counted.' },
    { id: 'one', label: 'k = 1', description: 'Every integer is a first power.' },
    { id: 'done', label: 'Return', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"l": l, "r": r, "k": k}',
  url: 'https://leetcode.com/problems/count-k-th-roots-in-a-range/',
  complexity: 'O(r^(1/k)) time for k at least 2, and O(1) for k = 1. The visualization caps r at 200.',
  question: "Count the integers x whose k-th power lies inside a given range.",
  approaches: [
    { name: "Power enumeration with early stop", intuition: "Raise x = 1, 2, ... to the k-th power and stop once the power passes the upper bound.", time: "O(r^(1/k))", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"l":1,"r":9,"k":3}' },
    { label: 'Example 2', input: '{"l":8,"r":30,"k":2}' },
    { label: 'Single value', input: '{"l":0,"r":0,"k":1}' },
    { label: 'Equal bounds', input: '{"l":5,"r":5,"k":2}' },
    { label: 'Full range', input: '{"l":0,"r":200,"k":30}' },
    { label: 'Long run: 100 to 200', input: '{"l":100,"r":200,"k":17}' },
  ],
}

const renderTrace = ({ step }) => <>
    <output aria-label="Current base">{`Base x = ${step.x ?? '-'}, power = ${step.power ?? '-'}, count = ${step.count}`}</output>
    <output aria-label="Step message">{step.message}</output>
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

export default function CountKthRoots() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Powers of a non-negative base grow, so the loop can stop as soon as a power exceeds r.</p>
    <p>Only the non-negative bases are needed: a negative base gives the same power for even k, and a negative power for odd k cannot lie in a range starting at 0.</p>
  </>} />
}
