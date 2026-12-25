import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1959',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with nums and k (e.g. {"nums":[4,9,6],"k":1})',
  url: 'https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/',
  complexity: 'O(k · n²) time with a table of (k + 1) by n cells. The visualization caps n at 8.',
  question: "Choose at most k resizing operations for a sequence of daily demands so that the total unused capacity is minimal.",
  approaches: [
    { name: "DP over segments", intuition: "Split the days into at most k + 1 consecutive blocks, sizing each block to its largest demand.", time: "O(n^2 k)", space: "O(n k)" },
  ],
  examples: [
    { label: 'One resize', input: '{"nums":[4,9,6],"k":1}' },
    { label: 'No resize', input: '{"nums":[4,9,6],"k":0}' },
    { label: 'Single value', input: '{"nums":[7],"k":0}' },
    { label: 'Equal values', input: '{"nums":[5,5,5],"k":2}' },
    { label: 'Largest values, eight items', input: '{"nums":[50,50,50,50,50,50,50,50],"k":7}' },
    { label: 'Long run: eight values', input: '{"nums":[13,50,21,38,27,16,29,6],"k":3}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const n = run.input.nums.length
      return <>
        <p>Values: <strong>{run.input.nums.join(', ')}</strong></p>
        <table aria-label="Minimum waste table" style={{ borderCollapse: 'collapse' }}>
          <thead><tr><th>blocks \ values used</th>{Array.from({ length: n + 1 }, (_, i) => <th key={i}>{i}</th>)}</tr></thead>
          <tbody>{step.table.map((row, b) => <tr key={b}><th>{b}</th>{row.map((v, i) => {
            const current = b === step.blocks && i === step.end
            return <td key={i} style={{ width: 40, height: 30, textAlign: 'center', border: '1px solid var(--border)', outline: current ? '2px solid var(--primary)' : 'none', background: v !== null && b > 0 ? 'var(--surface2)' : 'transparent' }}>{v === null ? '∞' : v}</td>
          })}</tr>)}</tbody>
        </table>
        <p>Each cell: the least waste for the first i values split into exactly b blocks. A block of values is sized to its largest value.</p>
        {step.result !== undefined && <output aria-label="Minimum waste">Minimum waste: {step.result}</output>}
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

export default function Problem1959Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
