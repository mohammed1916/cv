import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'pair', label: 'Pair', description: 'Score this pair by its product divided by the square of its gcd.' },
    { id: 'done', label: 'Complete', description: 'Report the best pair strength.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with nums)',
  url: 'https://leetcode.com/problems/maximize-pair-strength-using-gcd/',
  complexity: 'O(n² log M) time and O(1) extra space. The visualization caps input at 8 numbers.',
  question: "Score each pair of numbers as their product divided by the square of their gcd, and find the best pair.",
  approaches: [
    { name: "All-pairs scoring", intuition: "Try every pair, compute the gcd, and keep the best score.", time: "O(n^2 log M)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,3,5]}' },
    { label: 'Example 2', input: '{"nums":[4,6,8]}' },
    { label: "Two numbers", input: '{"nums":[7,11]}' },
    { label: "Equal values", input: '{"nums":[9,9,9]}' },
    { label: "Largest values at the limit", input: '{"nums":[100000,99999,100000,1]}' },
    { label: "Long run: 8 numbers", input: '{"nums":[79016,67,49971,10350,91378,94239,80223,41342]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.i}
      roleAt={i => (i === step.j ? 'pair' : '')} />
    <output aria-label="Best strength">{`Best so far: ${step.best ?? '(none)'}`}</output>
  </>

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

export default function MaximizePairStrength() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The strength of a pair is the product divided by the square of its gcd, so each pair is scored once.</p>
    <p>Since the gcd divides both numbers, the score equals (a / g) times (b / g), which stays an integer.</p>
  </>} />
}
