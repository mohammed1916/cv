import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1925',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Bound n (1 to 12)',
  url: 'https://leetcode.com/problems/count-square-sum-triples/',
  complexity: 'O(n²) pairs with an integer square-root test each. The visualization caps n at 12.',
  question: "Count ordered pairs of integers a and b up to n whose squares sum to a perfect square c squared with c at most n.",
  intuition: 'Test each pair of legs. The sum of squares is a perfect square exactly when its integer square root squared gives the sum back, and c must stay within the bound.',
  approaches: [
    { name: "Pairs with square check", intuition: "Try every pair and test whether the sum of squares is a perfect square no greater than n squared.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'n = 1', input: '1' },
    { label: 'n = 2', input: '2' },
    { label: 'n = 4', input: '4' },
    { label: 'n = 9', input: '9' },
    { label: 'n = 12', input: '12' },
  ],
}

const renderVisual = ({ run, step }) => {
  const n = run.input.n
  const hitSet = new Set(step.hits.map(([a, b]) => `${a},${b}`))
  return <>
    <table aria-label="Pairs (a, b)" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th>a \ b</th>{Array.from({ length: n }, (_, j) => <th key={j}>{j + 1}</th>)}</tr></thead>
      <tbody>{Array.from({ length: n }, (_, i) => <tr key={i}><th>{i + 1}</th>{Array.from({ length: n }, (_, j) => {
        const a = i + 1, b = j + 1
        const current = a === step.a && b === step.b
        const hit = hitSet.has(`${a},${b}`)
        return <td key={j} style={{ width: 34, height: 30, textAlign: 'center', border: '1px solid var(--border)', background: hit ? 'color-mix(in srgb, var(--success, #16a34a) 30%, var(--surface2))' : 'var(--surface2)', outline: current ? '2px solid var(--primary)' : 'none' }}>{hit ? step.hits.find(([x, y]) => x === a && y === b)[2] : ''}</td>
      })}</tr>)}</tbody>
    </table>
    <p>Green cells hold the hypotenuse c. Outlined cell is the pair being tested.</p>
    <output aria-label="Count so far">Count: {step.count}</output>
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

export default function Problem1925Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>A pair counts only when a² + b² is a perfect square c² and c stays within the bound. Each pair is tested once: take the integer square root of the sum and check whether squaring it gives the sum back.</p>
      <p>The bound fixes the search size, so every pair with both legs up to n is checked in constant time. Trying every triple would be slower and is useful only as a cross-check.</p>
      {step.message && <p>{step.message}</p>}
    </>}
  />
}
