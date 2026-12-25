import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1922',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Length n (1 to 40)',
  url: 'https://leetcode.com/problems/count-good-numbers/',
  complexity: 'O(log n) multiplications for each power. The visualization caps n at 40 so the bits fit on screen.',
  question: "Count strings of a given length in which digits at even positions are even primes and digits at odd positions are primes.",
  approaches: [
    { name: "Fast exponentiation", intuition: "Multiply the choices for even and odd positions using modular fast exponentiation.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Length 2', input: '2' },
    { label: 'Length 3', input: '3' },
    { label: 'Length 6', input: '6' },
    { label: 'Length 33', input: '33' },
    { label: 'Largest length 40', input: '40' },
  ],
}

function Column({ title, step }) {
  return <div style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 10, background: 'var(--surface2)', minWidth: 180 }}>
    <strong>{title}</strong>
    <div>Exponent bits: <code>{step.bits || '-'}</code></div>
    <div>Result so far: <strong>{step.result ?? '-'}</strong></div>
  </div>
}

const renderVisual = ({ step }) => <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
  <Column title="5 for even positions" step={step.part === 'odd' || step.part === 'done' ? { bits: '', result: '' } : step} />
  <Column title="4 for odd positions" step={step.part === 'odd' ? step : { bits: '', result: '' }} />
  <div style={{ border: '2px solid var(--primary)', borderRadius: 8, padding: 10 }}>
    <strong>Remaining exponent</strong><div>{step.remaining ?? step.exponent ?? '-'}</div>
  </div>
</div>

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

export default function Problem1922Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>Even positions (0, 2, 4, and so on) take one of five even digits, and odd positions take one of four prime digits. Choices at different positions do not affect each other, so the counts multiply.</p>
      <p>The answer is 5 raised to the number of even positions, times 4 raised to the number of odd positions, reduced modulo 1000000007.</p>
      <p>Repeated squaring computes each power in about log2(n) multiplications, and each bit of the exponent decides whether the current square joins the result.</p>
      {step.message && <p>{step.message}</p>}
    </>}
  />
}
