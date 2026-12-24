import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Upper limit n (whole number from 1 to 60)',
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity: 'O(n) time and O(1) space: one update per number, with the width kept as a single counter.',
  question: "Concatenate the binary forms of 1 through n and return the value modulo 1e9 + 7.",
  approaches: [
    { name: "Shift and add", intuition: "Shift the running value left by the bit length of each number, then add the number.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: EDGE_EXAMPLES.map(example => ({ label: example.label, input: String(example.n) })),
}

// Tape of appended pieces: each number is one block, its bits drawn in order.
// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { i, width, result, bits } = step.snapshot
    const n = run.input
    const appended = i === null ? (step.phase === 'done' ? n : 0) : i
    const blocks = Array.from({ length: appended }, (_, k) => k + 1)
    return <>
      <p style={{ margin: '0 0 6px' }}>Each number is written after the bits already on the tape. The tape grows wider only at powers of two.</p>
      <div role="img" aria-label="Binary tape" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
        {blocks.map(v => {
          const isCurrent = v === i
          return <span key={v} title={`${v} = ${v.toString(2)}`} style={{
            padding: '3px 6px', borderRadius: 6, fontFamily: 'monospace', fontSize: 13,
            border: `2px solid ${isCurrent ? 'var(--primary)' : 'var(--border)'}`,
            background: isCurrent ? 'var(--primary)' : (v & (v - 1)) === 0 ? 'var(--surface2)' : 'var(--surface)',
            color: isCurrent ? 'var(--on-primary, #fff)' : 'var(--text)',
          }}>{v.toString(2)}</span>
        })}
      </div>
      <table aria-label="Binary state" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
        <tbody>
          <tr><th scope="row">current number</th><td>{i ?? 'none yet'}</td></tr>
          <tr><th scope="row">binary of current</th><td>{bits ?? '-'}</td></tr>
          <tr><th scope="row">width (bits)</th><td>{width}</td></tr>
          <tr><th scope="row">result mod 1000000007</th><td>{result}</td></tr>
        </tbody>
      </table>
      <p>{i === null ? 'Shaded blocks are powers of two, where the width grows.' : `Shift the result left by ${width} bit${width === 1 ? '' : 's'}, then add ${i}.`}</p>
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

export default function ConcatenatedBinary() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Width only changes at powers of two:</strong> a number has one more bit than the previous number exactly when it is a power of two.</p>
    <p><strong>Modulo at every step:</strong> shifting and adding before reducing gives the same remainder as reducing the full concatenation at the end.</p>
  </>} />
}
