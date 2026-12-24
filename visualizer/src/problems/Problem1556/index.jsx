import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1556',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Whole number (no leading zeros)',
  url: 'https://leetcode.com/problems/thousand-separator/',
  complexity: 'O(d) time and O(d) space, where d is the number of digits.',
  question: "Insert a dot between each group of three digits in a number.",
  approaches: [
    { name: "Digit grouping", intuition: "Walk the digits from the right and insert a separator after every third digit.", time: "O(d)", space: "O(d)" },
  ],
  examples: edgeExamples,
}

const renderVisual = ({ step }) => {
      const { digits, out, count } = step.snapshot
      return <>
        <div aria-label="Digits" style={{ display: 'flex', gap: 4, fontFamily: 'monospace' }}>
          {digits.split('').map((d, i) => <div key={i} style={{ width: 28, textAlign: 'center', border: '1px solid var(--border)', padding: 4, background: step.snapshot.index === i ? 'var(--surface2)' : 'transparent' }}>{d}</div>)}
        </div>
        <p>Built so far (from the right): <code aria-label="Output">{out || ' '}</code></p>
        <p>Digits read: <strong>{count}</strong></p>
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

export default function ThousandSeparator() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual} renderReasoning={() => <>
      <p><strong>Key idea:</strong> the dots depend on positions counted from the right, so building the string from the right keeps the groups aligned with no special cases.</p>
      <p>A dot is added only when more digits remain to the left, so the output never starts or ends with a dot.</p>
    </>} />
}
