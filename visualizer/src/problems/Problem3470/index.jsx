import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Choose the first value of permutation k.' },
    { id: 'place', label: 'Place value', description: 'Skip whole blocks of completions until the rank falls inside one.' },
    { id: 'done', label: 'Complete', description: 'Report the permutation.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n": 1-8, "k": rank among alternating permutations}',
  url: 'https://leetcode.com/problems/permutations-iv/',
  complexity: 'O(n^2) candidate checks with memoised completion counts, each O(n^2) states. The visualization caps n at 8.',
  question: "Count permutations of 1 to n whose adjacent elements alternate between odd and even in a required way.",
  approaches: [
    { name: "Memoized completion counts", intuition: "Count completions for each remaining odd and even count and last parity.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'n 3, k 2', input: '{"n":3,"k":2}' },
    { label: 'n 4, k 2', input: '{"n":4,"k":2}' },
    { label: 'Smallest n with first k', input: '{"n":1,"k":1}' },
    { label: 'Middle k for n 3', input: '{"n":3,"k":2}' },
    { label: 'Last alternating permutation for n 4', input: '{"n":4,"k":5}' },
    { label: 'Largest n and k', input: '{"n":8,"k":1152}' },
    { label: 'Long run: n 8, k 700', input: '{"n":8,"k":700}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <p aria-label="Prefix">{`Prefix so far: [${step.prefix.join(', ')}]`}</p>
    <p>{`Rank still to find: ${step.rest}`}</p>
    {step.candidates.length > 0 && <table aria-label="Candidates at this position">
      <thead><tr><th>Value</th><th>Completions</th><th>Outcome</th></tr></thead>
      <tbody>{step.candidates.map(c => <tr key={c.value} data-role={c.chosen ? 'chosen' : ''}>
        <td>{c.value}</td>
        <td>{c.skipped === 'same parity' ? '—' : c.count}</td>
        <td>{c.chosen ? 'chosen' : c.skipped ?? 'skip'}</td>
      </tr>)}</tbody>
    </table>}
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PermutationsIV() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Alternating permutations of a prefix's remaining values can be counted from how many odd and even values remain and the parity of the last one placed.</p>
    <p>For each position, the values are tried in increasing order, and each one whose block of completions lies entirely before the target rank is skipped in one step.</p>
  </>} />
}
