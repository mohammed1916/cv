import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Fix the high bits and start with x equal to 0.' },
    { id: 'agree', label: 'Agree', description: 'Both values share this bit.' },
    { id: 'split', label: 'Split', description: 'The values differ here, so one of them gets the 1.' },
    { id: 'done', label: 'Complete', description: 'Report the product modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a, b (0 to 255) and n (1 to 8) (JSON)',
  url: 'https://leetcode.com/problems/maximum-xor-product/',
  complexity: 'O(n) time. The product is computed with exact integers before the modulus.',
  question: "Given a, b and n, find x below 2^n that maximises the product of the two XORs (a XOR x) and (b XOR x).",
  approaches: [
    { name: "Greedy by bit", intuition: "Decide each bit from the top, choosing the value that keeps the larger factor on the side where the gap requires it.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three steps from 11 and 4', input: '{"a":11,"b":4,"n":3}' },
    { label: 'Six steps, larger second value', input: '{"a":9,"b":15,"n":6}' },
    { label: 'Single bit', input: '{"a":0,"b":0,"n":1}' },
    { label: 'Equal inputs', input: '{"a":5,"b":5,"n":3}' },
    { label: 'Upper limits', input: '{"a":255,"b":255,"n":8}' },
    { label: 'Long run: 8 bits', input: '{"a":173,"b":211,"n":8}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
    const n = run.input.n
    return <>
      <IndexedSequence label="Bits of x, high to low" length={n} valueAt={i => (step.x >> (n - 1 - i)) & 1}
        active={step.bit === null ? -1 : n - 1 - step.bit} roleAt={i => (step.bit !== null && i > n - 1 - step.bit ? 'decided' : '')} />
      <output aria-label="Current values">{`a xor x = ${run.input.a ^ step.x}, b xor x = ${run.input.b ^ step.x}, gap = ${step.gap}`}</output>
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

export default function MaximumXorProduct() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The product is largest when the two values are as large as possible and as close as possible.</p>
    <p>Where both values have a 0, flipping x makes both 1, which adds the most. Where they differ, x only chooses which value gets the 1, so the choice keeps their difference small.</p>
  </>} />
}
