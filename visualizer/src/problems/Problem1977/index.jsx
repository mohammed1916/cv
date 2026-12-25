import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1977',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Digit string (e.g. 1234)',
  url: 'https://leetcode.com/problems/number-of-ways-to-separate-numbers/',
  complexity: 'O(n²) table cells with prefix sums and one string comparison per cell. The visualization caps the string at 12 digits.',
  question: "Count the ways to split a digit string into a non-decreasing sequence of positive numbers without leading zeros.",
  approaches: [
    { name: "LCP table and prefix sums", intuition: "Use the longest common prefix of suffixes to compare adjacent pieces, then count splits with prefix sums.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Four digits', input: '1234' },
    { label: 'Leading zero inside', input: '1003' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const num = run.input.num
      const n = num.length
      return <>
        <IndexedSequence
          label="Digits; the last number is shaded between l and r"
          length={n}
          active={step.start >= 0 ? step.start : -1}
          valueAt={i => num[i]}
          roleAt={i => {
            if (step.start < 0 || i < step.start || i >= step.start + Math.max(0, step.len)) return ''
            if (i === step.start) return 'l'
            if (i === step.start + step.len - 1) return 'r'
            return 'window'
          }}
        />
        {step.table && <table aria-label="Ways table (start by length)" style={{ borderCollapse: 'collapse', marginTop: 8 }}>
          <thead><tr><th>start \ length</th>{Array.from({ length: n }, (_, k) => <th key={k}>{k + 1}</th>)}</tr></thead>
          <tbody>{Array.from({ length: n }, (_, i) => <tr key={i}><th>{i}</th>{Array.from({ length: n }, (_, k) => {
            const len = k + 1
            const current = step.start === i && step.len === len
            const v = step.table[i] ? step.table[i][len] : 0
            return <td key={k} style={{ width: 36, height: 28, textAlign: 'center', border: '1px solid var(--border)', outline: current ? '2px solid var(--primary)' : 'none', background: v ? 'var(--surface2)' : 'transparent' }}>{i + len <= n && v ? v : ''}</td>
          })}</tr>)}</tbody>
        </table>}
        <p>Row = start of the last number, column = its length. A cell counts the ways to split everything before it.</p>
        {step.result !== undefined && <output aria-label="Ways">Ways: {step.result}</output>}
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

export default function Problem1977Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
