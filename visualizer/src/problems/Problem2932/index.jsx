import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Sort the numbers so strong partners sit in a window.' },
    { id: 'window', label: 'Window', description: 'Advance the left edge until every value in the window is a strong partner.' },
    { id: 'pair', label: 'Pair', description: 'Compare each pair in the window by XOR.' },
    { id: 'done', label: 'Complete', description: 'Report the best XOR found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integers from 1 to 100 (JSON object with nums)',
  url: 'https://leetcode.com/problems/maximum-strong-pair-xor-i/',
  complexity: 'O(n^2) time in the worst case and O(n) space. The visualization caps the list at 12 numbers.',
  question: "Find the maximum XOR over pairs that form a strong pair, where two values are strong when their gap is at most the smaller value.",
  approaches: [
    { name: "Sorted window with pair checks", intuition: "Sort the values and slide a left pointer past values that are too far from the right one, testing pairs inside the window.", time: "O(n^2)", space: "O(1)" },
    { name: "Brute force pairs", intuition: "Test every pair directly against the strong-pair rule and keep the largest XOR.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[1,2,3,4,5]}' },
    { label: 'Far apart', input: '{"nums":[1,100]}' },
    { label: 'Single number', input: '{"nums":[5]}' },
    { label: 'Equal pair', input: '{"nums":[7,7]}' },
    { label: 'Largest value', input: '{"nums":[100,1,50,100,64]}' },
    { label: 'Long run: 12 values', input: '{"nums":[25,26,83,44,2,39,44,100,35,33,56,15]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => {
    const roleAt = index => {
      if (step.pairing === index) return 'pair'
      if (step.left <= index && index <= step.right) return 'window'
      return ''
    }
    return <>
      <IndexedSequence label="Sorted numbers" length={step.values.length} valueAt={index => step.values[index]}
        active={step.right} roleAt={roleAt} />
      <output aria-label="Best XOR">{`Best strong-pair XOR so far: ${step.best}`}</output>
    </>
  }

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

export default function MaximumStrongPairXor() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A pair (x, y) with x at most y is strong exactly when y is at most twice x. After sorting, the partners of each value form a contiguous window.</p>
    <p>The window's left edge only moves forward as the right edge advances, so the scan stays linear in the window moves.</p>
  </>} />
}
