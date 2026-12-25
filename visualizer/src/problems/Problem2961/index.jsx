import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty result.' },
    { id: 'reduce', label: 'Reduce', description: 'Compute a^b modulo 10.' },
    { id: 'power', label: 'Power', description: 'Raise that to c, modulo m.' },
    { id: 'keep', label: 'Keep', description: 'The value matches the target, so keep the index.' },
    { id: 'skip', label: 'Skip', description: 'The value does not match the target.' },
    { id: 'done', label: 'Complete', description: 'Report every matching index.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with variables ([a, b, c, m] rows) and target (JSON)',
  url: 'https://leetcode.com/problems/double-modular-exponentiation/',
  complexity: 'O(n log max(b, c)) time for n variables. The visualization caps n at 6.',
  question: "Find the indices where a two-level modular exponentiation equals a target value.",
  approaches: [
    { name: "Direct evaluation", intuition: "Compute the inner power modulo 10, then the outer power modulo m, for each item and compare with the target.", time: "O(n log max)", space: "O(answer)" },
  ],
  examples: [
    { label: 'Two rows, target eight', input: '{"variables":[[2,5,3,7],[4,1,6,2]],"target":8}' },
    { label: 'No match', input: '{"variables":[[39,3,1000,1000]],"target":17}' },
    { label: 'Unit values', input: '{"variables":[[1,1,1,1]],"target":0}' },
    { label: 'Equal rows', input: '{"variables":[[2,2,2,5],[2,2,2,5]],"target":0}' },
    { label: 'Upper limits', input: '{"variables":[[1000,1000,1000,1000]],"target":1000}' },
    { label: 'Long run: 6 rows', input: '{"variables":[[878,541,409,426],[454,380,482,927],[52,441,433,139],[484,462,716,887],[579,429,953,883],[435,14,514,192]],"target":0}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <table aria-label="Variables and results">
      <thead><tr><th>Index</th><th>[a, b, c, m]</th><th>x = a^b mod 10</th><th>y = x^c mod m</th></tr></thead>
      <tbody>{run.input.variables.map((row, i) => <tr key={i} data-role={i === step.at ? 'active' : undefined}>
        <td>{i}</td><td>[{row.join(', ')}]</td>
        <td>{i === step.at && step.x !== null ? step.x : ''}</td>
        <td>{i === step.at && step.y !== null ? step.y : ''}</td>
      </tr>)}</tbody>
    </table>
    <output aria-label="Result so far">{`Target ${run.input.target}. Matches so far: [${step.result.join(', ')}]`}</output>
  </>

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

export default function DoubleModularExponentiation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The expression is ((a^b mod 10)^c) mod m. Taking the power modulo 10 first keeps the numbers small, and the second power is then reduced modulo m.</p>
    <p>A modulus of one makes every value zero, which the reduction handles without a special case.</p>
  </>} />
}
