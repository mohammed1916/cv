import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3954,
  phases: [
    { id: 'start', label: 'Window', description: 'Only numbers within k of n are candidates.' },
    { id: 'add', label: 'Compatible', description: 'No set bit is shared with n, so add x.' },
    { id: 'skip', label: 'Shares a bit', description: 'x shares a set bit with n, so skip it.' },
    { id: 'done', label: 'Return', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"n": n, "k": k}',
  url: 'https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/',
  complexity: 'O(k) time and O(1) extra space.',
  question: "Sum the numbers within k of n that share no set bit with n.",
  approaches: [
    { name: "Window scan with bitwise AND", intuition: "Scan the window of numbers near n and add those whose bitwise AND with n is zero.", time: "O(k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":2,"k":3}' },
    { label: 'Example 2', input: '{"n":5,"k":1}' },
    { label: 'Smallest pair', input: '{"n":1,"k":1}' },
    { label: 'Equal n and k', input: '{"n":4,"k":4}' },
    { label: 'Largest allowed values', input: '{"n":100,"k":100}' },
    { label: 'Long run: n = 87, k = 42', input: '{"n":87,"k":42}' },
  ],
}

const renderTrace = ({ step }) => <>
    <output aria-label="Window">{`Window: ${step.range ? `[${step.range[0]}, ${step.range[1]}]` : '-'}. Current x: ${step.x ?? '-'}. Total: ${step.total}.`}</output>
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

export default function SumCompatibleNumbers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>The condition |n - x| at most k limits x to a window of width 2k + 1, so no larger range needs to be checked.</p>
    <p>A bitwise AND of n and x is zero exactly when they share no set bit.</p>
  </>} />
}
