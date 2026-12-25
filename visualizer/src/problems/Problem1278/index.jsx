import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Costs', description: 'Price each substring by the changes it needs to be a palindrome.' },
    { id: 'cost', label: 'Substring cost', description: 'Count the mismatched mirror pairs in this substring.' },
    { id: 'base', label: 'Base case', description: 'Zero parts cover zero letters at no cost.' },
    { id: 'cell', label: 'Best split', description: 'Choose the cheapest previous cut for this many parts and prefix length.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest changes for k palindromes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String (JSON object with lowercase s and k)',
  url: 'https://leetcode.com/problems/palindrome-partitioning-iii/',
  complexity: 'O(n^3 + k * n^2) time and O(n^2) space. The visualization caps input at 8 letters.',
  question: "Split a string into a given number of parts with the fewest letter changes needed to make each part a palindrome.",
  approaches: [
    { name: "Cost table and layered DP", intuition: "Compute the change cost of every substring, then build the best split over the number of parts.", time: "O(n^3 + k x n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Three parts', input: '{"s":"abcdb","k":2}' },
    { label: 'Already split', input: '{"s":"abbaz","k":2}' },
    { label: 'Single letter', input: '{"s":"a","k":1}' },
    { label: 'Repeated letters', input: '{"s":"aaaa","k":2}' },
    { label: 'Largest length', input: '{"s":"abcdefgh","k":8}' },
    { label: 'Long run: 8 letters, k 5', input: '{"s":"aabbccdd","k":5}' },
  ],
}

export default function PalindromePartition() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    {step.table && <DPTable title="best[parts][prefix]: changes for the first letters" values={step.table}
      rowLabels={step.table.map((_, p) => p)} columnLabels={step.table[0].map((_, e) => e)}
      activeCell={step.cell ? { row: step.cell[0], column: step.cell[1] } : null} />}
    <output aria-label="Status">{step.message}</output>
    {step.range && <p aria-label="Substring">{`Substring: ${run.input.s.slice(step.range[0], step.range[1] + 1)}`}</p>}
  </>} renderReasoning={() => <>
    <p>A palindrome compares mirror pairs. Each mismatched pair needs one letter changed, so a substring's price is its count of mismatched pairs.</p>
    <p>The layered table adds one part at a time: the last part starts after some prefix that the earlier parts already cover.</p>
  </>} />
}
