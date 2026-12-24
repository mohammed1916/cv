import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The running balance begins at zero.' },
    { id: 'scan', label: 'Scan', description: 'Each a adds one and each b subtracts one.' },
    { id: 'done', label: 'Result', description: 'The leftover letters are the absolute balance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String of letters a and b (1 to 40 characters), or a JSON string',
  url: 'https://leetcode.com/problems/minimum-string-length-after-balanced-removals/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Repeatedly delete adjacent-free pairs of a and b letters and report the shortest string that remains.",
  approaches: [
    { name: "Running balance", intuition: "Track the running a-minus-b balance; the leftover letters are exactly the final imbalance.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: 'aabaa' },
    { label: 'All a', input: 'bbbab' },
    { label: "Single letter", input: "\"a\"" },
    { label: "Equal counts", input: "\"abba\"" },
    { label: "Longest allowed string", input: "\"abababababababababababababababababababab\"" },
    { label: "Long run: 40 letters", input: "\"ababaabbbbaaabbababbaababababbbbbbabbbbb\"" },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.at}
      roleAt={i => (i === step.at ? 'window' : '')} />
    <output aria-label="Balance check">{`a minus b = ${step.balance}`}</output>
  </>

const renderReasoning = () => <>
    <p>Removing a substring with equal a and b counts never changes the difference between the two totals.</p>
    <p>Whatever remains can only be the surplus of one letter, so the final length is the absolute value of that surplus.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumStringLengthAfterBalancedRemovals() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
