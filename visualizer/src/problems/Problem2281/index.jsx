import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2281',
  phases: [
    { id: 'weakest', label: 'Weakest', description: 'For each wizard, find the groups where it is the weakest, between its left and right boundaries.' },
    { id: 'done', label: 'Result', description: 'Add every contribution and reduce modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"strength": [1, 3, 1, 2]}',
  url: 'https://leetcode.com/problems/sum-of-total-strength-of-wizards/',
  complexity: 'O(n) time with a monotonic stack and prefix sums of prefix sums, and O(n) space.',
  question: "For every subarray, multiply its minimum by its sum, and return the total over all subarrays modulo a prime.",
  approaches: [
    { name: "Monotonic stack with prefix sums of prefix sums", intuition: "Use a monotonic stack to find how far each value is the minimum, and prefix sums of prefix sums to add subarray sums in constant time.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five wizards', input: '{"strength":[6,1,4,4,2]}' },
    { label: 'Two equal', input: '{"strength":[2,2]}' },
    { label: 'Single wizard', input: '{"strength":[7]}' },
    { label: 'Repeated minimum', input: '{"strength":[3,1,3,1]}' },
    { label: 'Twelve wizards', input: '{"strength":[4,9,2,7,5,8,3,6,1,10,12,2]}' },
    { label: 'Peak then valley', input: '{"strength":[11,15,12,3,18,20]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const s = run.input.strength
    return <>
      <IndexedSequence label="strength" length={s.length} valueAt={i => s[i]} active={step.i}
        roleAt={i => (i === step.i ? 'weakest' : step.l >= 0 && i === step.l ? 'l' : step.r >= 0 && i === step.r ? 'r' : step.l >= 0 && i >= step.l && i <= step.r ? 'window' : '')} />
      <output aria-label="Running total">{`total ${step.total}`}</output>
      <p role="status">{step.message}</p>
    </>
  }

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

export default function WizardStrength() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
      renderOverview={() => <OverviewVisual />}
    <p>Each group's total strength is its weakest member times its sum. Count each group once by giving it to its leftmost weakest wizard.</p>
    <p>For a wizard, the groups where it is that weakest member start between its left boundary and itself, and end between itself and its right boundary. Prefix sums of prefix sums give the sum of all those group sums in constant time.</p>
  </>} />
}
