import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2011',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Operations as JSON strings',
  url: 'https://leetcode.com/problems/final-value-of-variable-after-performing-operations/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Find the final value of a variable after a sequence of increment and decrement operations.",
  intuition: "The middle character of every operation is its sign, so one running integer is enough.",
  approaches: [
    { name: "Count operations", intuition: "Add one for each operation that contains a plus and subtract one otherwise.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two downs then up', input: '["--X","--X","X++"]' },
    { label: 'Up and down', input: '["X++","--X","++X"]' },
    { label: 'Single', input: '["X--"]' },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { ops, index, x } = step.snapshot
    return <>
      <ol aria-label="Operations" style={{ listStyle: 'none', padding: 0, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {ops.map((op, i) => <li key={i} style={{
          fontFamily: 'monospace', padding: '4px 8px', color: 'var(--text)',
          border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--primary)' : 'var(--border)'}`,
          background: i < index ? 'var(--surface2)' : 'transparent',
        }}>{op}</li>)}
      </ol>
      <p>X = <strong>{x}</strong>{index >= 0 ? ` after operation ${index + 1}` : ' before any operation'}.</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function FinalValueOfVariable() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>Each operation contains exactly one sign, which decides whether X goes up or down by one.</p>}
    />
  )
}
