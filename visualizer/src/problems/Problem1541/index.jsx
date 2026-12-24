import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No open brackets are waiting yet.' },
    { id: 'open', label: 'Open', description: 'An open bracket needs two close brackets later.' },
    { id: 'pair', label: 'Close pair', description: 'Two close brackets are read together.' },
    { id: 'single', label: 'Single close', description: 'One close bracket is missing its partner.' },
    { id: 'done', label: 'Complete', description: 'Add the insertions still owed to open brackets.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s made of ( and ) (JSON)',
  url: 'https://leetcode.com/problems/minimum-insertions-to-balance-a-parentheses-string/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Find the fewest insertions needed to balance a string of brackets, where each open bracket needs two closes.",
  approaches: [
    { name: "Scan with a counter", intuition: "Track open brackets and pair close brackets two at a time, adding a missing one when needed.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"(()))"}' },
    { label: 'Example 2', input: '{"s":"())"}' },
    { label: 'Single bracket', input: '{"s":")"}' },
    { label: 'Balanced pair', input: '{"s":"()"}' },
    { label: 'Only opening brackets', input: '{"s":"((("}' },
    { label: 'Largest: 20 brackets', input: '{"s":"(((((((((())))))))))"}' },
    { label: 'Long run: 20 brackets', input: '{"s":"))((()(((((((())))(("}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.i} roleAt={i => (i < step.i ? 'read' : '')} />
    <output aria-label="Counts">{`Open brackets waiting: ${step.open}. Insertions so far: ${step.ans}.`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BalanceParentheses() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A bracket opened once needs two close brackets, so the scan pairs close brackets two at a time.</p>
    <p>A close bracket with no open bracket waiting costs one insertion for its missing open bracket.</p>
  </>} />
}
