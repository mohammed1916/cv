import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

function PopcountChips({ n, c }) {
  const bits = n.toString(2).length
  return <ol aria-label="Popcount classes" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
    {Array.from({ length: bits }, (_, i) => i + 1).map(value => <li key={value} data-current={value === c ? 'yes' : undefined}
      style={{ border: '1px solid var(--surface2)', borderRadius: 6, padding: '4px 8px', background: value === c ? 'var(--primary)' : 'var(--surface2)', color: value === c ? 'var(--primary-contrast)' : 'var(--text)' }}>
      popcount {value}
    </li>)}
  </ol>
}

const definition = {
  phases: [
    { id: 'zero', label: 'k = 0', description: 'Only the number 1 has depth 0.' },
    { id: 'class', label: 'Popcount class', description: 'Count the numbers up to n with this many set bits, when their depth is k minus 1.' },
    { id: 'adjust', label: 'Remove 1', description: 'The number 1 is in the popcount-1 class but has depth 0.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n and k',
  url: 'https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/',
  complexity: 'O(log^2 n) time with binomial coefficients, independent of the size of n.',
  question: "Count integers from 1 to n whose popcount-depth equals k.",
  approaches: [
    { name: "Binomial counting by popcount", intuition: "Group integers by popcount class and count them with binomial coefficients, since each popcount-depth step shrinks the value.", time: "O(log^2 n)", space: "O(log n)" },
  ],
  examples: [
    { label: 'Twenty, two rounds', input: '{"n":20,"k":2}' },
    { label: 'Smallest n, no rounds', input: '{"n":1,"k":0}' },
    { label: 'Single one', input: '{"n":1,"k":0}' },
    { label: 'Two, depth one', input: '{"n":2,"k":1}' },
    { label: 'Largest n and k', input: '{"n":1000000000000000,"k":5}' },
    { label: 'Long run: 12 digits', input: '{"n":999999999999,"k":3}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <PopcountChips n={run.input.n} c={step.c} />
  <output aria-label="Class">{step.c === null ? `n = ${run.input.n}, k = ${run.input.k}` : `Popcount ${step.c}: ${step.count} numbers, depth of this class ${step.depth + 1}`}</output>
  <output aria-label="Total">{`Running total: ${step.total}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function PopcountDepthCount() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>The depth of x is one more than the depth of its popcount, so a number has depth k exactly when its popcount has depth k minus 1.</p>
    <p>Each popcount class up to n is counted from the bits of n with binomial coefficients, so n up to 10^15 needs no enumeration.</p>
  </>} />
}
