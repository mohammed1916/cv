import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

function SensorTiling({ run }) {
  const { n, m, k } = run.input
  const side = 2 * k + 1
  const rows = Math.ceil(n / side), cols = Math.ceil(m / side)
  const W = 240, cell = Math.min(W / Math.max(1, cols), W / Math.max(1, rows))
  return <svg viewBox={`0 0 ${cols * cell + 2} ${rows * cell + 2}`} role="img" aria-label={`Sensor squares of side ${side} tiling the grid`} style={{ width: 240, maxWidth: '100%' }}>
    {Array.from({ length: rows * cols }, (_, i) => {
      const r = Math.floor(i / cols), c = i % cols
      return <rect key={i} x={c * cell + 1} y={r * cell + 1} width={cell - 2} height={cell - 2} fill="var(--primary)" fillOpacity="0.35" stroke="var(--text)" />
    })}
  </svg>
}

const definition = {
  phases: [
    { id: 'side', label: 'Block', description: 'A sensor covers a square of side 2k + 1 around it.' },
    { id: 'rows', label: 'Rows', description: 'Stack bands of that height down the rows.' },
    { id: 'cols', label: 'Columns', description: 'Stack bands of that width across the columns.' },
    { id: 'done', label: 'Complete', description: 'The sensor count is rows times columns.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n, m and k',
  url: 'https://leetcode.doocs.org/en/lc/3648/',
  complexity: 'O(1) time: two ceiling divisions.',
  question: "Find the fewest sensors needed to cover a grid, where each sensor covers a square block of a given size.",
  approaches: [
    { name: "Ceiling division", intuition: "Divide each side by the sensor block size and round up.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Seven by four, three steps', input: '{"n":7,"m":4,"k":3}' },
    { label: 'Single cell, no steps', input: '{"n":1,"m":1,"k":0}' },
    { label: 'Smallest sizes', input: '{"n":1,"m":1,"k":0}' },
    { label: 'Equal sides', input: '{"n":2,"m":2,"k":2}' },
    { label: 'Largest sizes', input: '{"n":1000,"m":1000,"k":1000}' },
    { label: 'Long run: n = 637, m = 911', input: '{"n":637,"m":911,"k":500}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <SensorTiling run={run} />
  <output aria-label="Grid">{`Grid ${run.input.n} by ${run.input.m}, k = ${run.input.k}`}</output>
  <output aria-label="Bands">{`Rows: ${step.rows ?? '-'}, columns: ${step.cols ?? '-'}, sensors: ${step.result ?? '-'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumSensorsGrid() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>A sensor covers every cell within Chebyshev distance k, which is a square of side 2k+1 centred on it.</p>
    <p>Squares of that side tile the grid, and the rows and columns can be counted separately, so the count is a product of two ceiling divisions.</p>
  </>} />
}
