import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2232',
  phases: [
    { id: 'setup', label: 'Split', description: 'Split the expression at its plus sign.' },
    { id: 'try', label: 'Try', description: 'Place one pair of parentheses and evaluate the result.' },
    { id: 'done', label: 'Result', description: 'Return the placement with the smallest value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"expression": "316+52"}',
  url: 'https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/',
  complexity: 'O(a * b) time and O(a + b) space for left digits a and right digits b. Each candidate is built and evaluated once.',
  question: "Add one pair of parentheses around the plus sign in an expression of the form a+b with numbers, to make the smallest possible value.",
  approaches: [
    { name: "Try every split", intuition: "Each parenthesis placement puts the plus sign between a left part and a right part; try each one and keep the smallest result.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"expression":"316+52"}' },
    { label: 'Short', input: '{"expression":"8+943"}' },
    { label: 'Long right', input: '{"expression":"5+6789"}' },
    { label: 'Smallest sum', input: '{"expression":"1+1"}' },
    { label: 'Equal lengths tie', input: '{"expression":"555+555"}' },
    { label: 'Longest allowed', input: '{"expression":"98765+4321"}' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label="candidate characters" length={step.shown.length} valueAt={i => step.shown[i]}
      active={step.shown.indexOf('+')}
      roleAt={i => (step.shown[i] === '(' || step.shown[i] === ')' ? 'paren' : step.shown[i] === '+' ? 'plus' : '')} />
    <output aria-label="Candidate value">{step.value === null ? 'not evaluated' : `${step.shown} = ${step.value}`}</output>
    <p aria-label="Best so far">{step.best ? `Best so far: ${step.best}` : 'No candidate yet'}</p>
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

export default function MinimizeWithParentheses() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
      renderOverview={() => <OverviewVisual />}
    <p>The parentheses must open somewhere in the left number and close somewhere in the right number. Each choice gives a product of the outer digits with a sum in the middle.</p>
    <p>A prefix of the left number multiplies the group, and a suffix of the right number multiplies it too. An empty prefix or suffix counts as the factor 1.</p>
  </>} />
}
