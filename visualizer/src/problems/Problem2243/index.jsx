import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2243',
  phases: [
    { id: 'setup', label: 'Start', description: 'Start with the digit string.' },
    { id: 'group', label: 'Group', description: 'Cut the string into groups of k and sum each group.' },
    { id: 'merge', label: 'Merge', description: 'Join the group sums into a new string.' },
    { id: 'done', label: 'Result', description: 'The string fits within k, so it is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"s": "80512", "k": 3}',
  url: 'https://leetcode.com/problems/calculate-digit-sum-of-a-string/',
  complexity: 'O(L * rounds) time for a string of length L. Each round shrinks the string by a factor of about k.',
  question: "Repeatedly replace a digit string by the digit sums of consecutive groups until it is no longer than k.",
  approaches: [
    { name: "Simulate the grouping", intuition: "Each round splits the string into groups of k digits and replaces each group with its digit sum.", time: "O(n^2 / k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"80512","k":3}' },
    { label: 'Two digits', input: '{"s":"2024","k":2}' },
    { label: 'Smallest string', input: '{"s":"7","k":2}' },
    { label: 'Equal digits tie', input: '{"s":"9999","k":2}' },
    { label: 'Long run: twenty digits', input: '{"s":"98765432109876543210","k":10}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label={step.round === 0 ? 'digits' : `digits after round ${step.round}`} length={step.current.length} valueAt={i => step.current[i]}
      active={step.at ?? -1} roleAt={i => `group ${Math.floor(i / run.input.k) + 1}`} />
    <ol aria-label="Group sums">
      {step.groups.map((g, i) => <li key={i}>{`${g.part} = ${g.sum}`}</li>)}
    </ol>
    <p role="status">{step.message}</p>
  </>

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

export default function DigitSumRounds() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition}
      renderOverview={() => <OverviewVisual />}
    renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each round replaces every group of k digits with its digit sum, keeps the groups in order, and joins them. The string shrinks each round.</p>
    <p>The process stops when the string is no longer longer than k.</p>
  </>} />
}
