import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best variance to zero.' },
    { id: 'pair', label: 'Letter pair', description: 'Choose the letters counted +1 and -1.' },
    { id: 'scan', label: 'Scan', description: 'Update the open window for this character.' },
    { id: 'done', label: 'Complete', description: 'Report the largest variance.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object {"s": lowercase string, up to 20 letters}',
  url: 'https://leetcode.com/problems/substring-with-largest-variance/',
  complexity: 'O(26 * 26 * n) time. The visualization caps input at 20 letters.',
  question: "Find the largest difference between the counts of two letters in any substring.",
  approaches: [
    { name: "Kadane's algorithm for each letter pair", intuition: "For each ordered pair of letters, run Kadane's method that restarts whenever the running difference drops below zero.", time: "O(26^2 * n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: banana', input: '{"s": "banana"}' },
    { label: 'No variance', input: '{"s": "abcde"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'One letter only', input: '{"s":"aaaa"}' },
    { label: 'Ten a and ten b', input: '{"s":"aaaaaaaaaabbbbbbbbbb"}' },
    { label: 'Long run: 20 letters', input: '{"s":"caabbaccbadabdbcaddb"}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const [a, b] = step.pair || []
    return <>
      <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index}
        roleAt={i => (a && run.input.s[i] === a ? 'a (+1)' : b && run.input.s[i] === b ? 'b (-1)' : '')} />
      <output aria-label="Variance">{step.pair ? `Pair a=${a}, b=${b}: opened ${step.opened}, paired ${step.paired}, best ${step.best}` : `Best variance so far: ${step.best}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SubstringWithLargestVariance() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The variance of a substring is its largest letter count minus its smallest. Fixing the pair a and b turns the question into the largest sum of +1 for a and -1 for b.</p>
    <p>The window must contain b, because a window without b is not a valid pair. The paired value tracks only windows that include b.</p>
  </>} />
}
