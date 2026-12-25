import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'factor', label: 'Primes', description: 'Record the last index where each prime appears.' },
    { id: 'scan', label: 'Scan splits', description: 'Track how far the prefix primes reach.' },
    { id: 'done', label: 'Complete', description: 'Report the first valid split.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (JSON list of positive integers)',
  url: 'https://leetcode.com/problems/split-the-array-to-make-coprime-products/',
  complexity: 'O(n * sqrt(M)) time for n values up to M, using trial division. The visualization caps input at 10 values.',
  question: "Find the smallest index where the prefix product and suffix product share no common factor.",
  approaches: [
    { name: "Track primes by position", intuition: "Record the last position of each prime on the right, and find the earliest valid split.", time: "O(n sqrt(M))", space: "O(primes)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,7,8,15,3,5]}' },
    { label: 'Example 2', input: '{"nums":[4,7,15,8]}' },
    { label: 'Two values', input: '{"nums":[1,2]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4]}' },
    { label: 'Ten values, largest allowed', input: '{"nums":[60,60,60,60,60,60,60,60,60,60]}' },
    { label: 'Long run: ten values', input: '{"nums":[5,59,15,16,39,30,58,21,29,19]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <table aria-label="Prime factors">
      <thead><tr><th>Index</th><th>Value</th><th>Prime factors</th></tr></thead>
      <tbody>{run.input.nums.map((value, i) => <tr key={i} className={i === step.index ? 'is-active' : ''}>
        <td>{i}</td><td>{value}</td><td>{run.factors[i].join(', ') || 'none'}</td>
      </tr>)}</tbody>
    </table>
    <output aria-label="Reach">{`Reach ${step.reach}. ${step.message}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CoprimeProductSplit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two products share no prime exactly when every prime in the prefix ends before the split.</p>
    <p>Tracking the furthest last index among the prefix primes answers that in one pass.</p>
  </>} />
}
