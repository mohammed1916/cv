import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MinOperationsPalindromicView from './MinOperationsPalindromicView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '4053',
  phases: [
    { id: 'setup', label: 'Palindromes', description: 'Prepare the sorted list of positive palindromes.' },
    { id: 'search', label: 'Neighbours', description: 'Find the nearest palindromes of the same parity.' },
    { id: 'add', label: 'Cost', description: 'Take the cheaper side and add its cost.' },
    { id: 'done', label: 'Result', description: 'Report the total number of operations.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of positive integers, e.g. [10, 21, 34]',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/',
  complexity: 'O(P + n log P) time after building the sorted palindrome list P once, where P is about 2 * 10^5 values up to 10 digits. The visualization caps the array at 12 values.',
  question: "Each step moves a value by two, so its parity is fixed; find the fewest operations that make every element palindromic.",
  approaches: [
    { name: "Nearest palindrome per value", intuition: "Use a sorted palindrome list and take the nearest palindrome of the same parity for each value.", time: "O(P + n log P)", space: "O(P)" },
  ],
  examples: [
    { label: 'Mixed parities', input: '[10, 21, 34]' },
    { label: 'Already palindromes', input: '[1, 22, 303]' },
    { label: "Single value", input: "[1]" },
    { label: "Equal values", input: "[5,5,5]" },
    { label: "Largest values", input: "[1000000000,999999999]" },
    { label: "Long run: twelve values", input: "[91103075,636516379,282109352,700505987,124460083,812645212,197015351,127997322,558688571,455966049,937110489,260379461]" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MinOperationsPalindromicView run={run} step={step} />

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

export default function MinOperationsPalindromicVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `The sum of the chosen costs is ${run.result}.` : ''}
        </p>
      )}
    />
  )
}
