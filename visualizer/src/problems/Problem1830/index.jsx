import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the rank of the whole string at zero.' },
    { id: 'position', label: 'Position', description: 'Count the arrangements that place a smaller letter here.' },
    { id: 'done', label: 'Complete', description: 'Report the operations count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String (JSON object with lowercase s)',
  url: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/',
  complexity: 'O(n * 26 * n) time for the multinomial counts. The visualization caps input at 8 letters.',
  question: "Count the swap operations needed to sort a string into its lexicographically smallest order using a specific move.",
  approaches: [
    { name: "Multinomial counts", intuition: "Count the permutations of the smaller letters with factorial counts.", time: "O(n * 26 * n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Descending', input: '{"s":"cba"}' },
    { label: 'Repeated letters', input: '{"s":"aabaa"}' },
  { label: 'Single letter', input: "{\"s\":\"a\"}" },
  { label: 'Equal letters', input: "{\"s\":\"zzzz\"}" },
  { label: 'Longest allowed', input: "{\"s\":\"abcdefgh\"}" },
  { label: 'Long run: eight letters', input: "{\"s\":\"dbhrvwak\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} active={step.index}
      valueAt={i => run.input.s[i]}
      roleAt={i => (i < step.index ? 'counted' : i === step.index ? 'current' : 'waiting')} />
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SortingOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each operation moves the string one step back in the list of its arrangements, so the number of operations is how many arrangements sort before it.</p>
    <p>Placing a smaller letter at the current position leaves a fixed set of letters to arrange, and that count is a multinomial coefficient.</p>
  </>} />
}
