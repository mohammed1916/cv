import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import PalindromeSwapView from './PalindromeSwapView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2193',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Lowercase letters, e.g. aabb',
  url: 'https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/',
  complexity: 'O(n^2) time in the worst case for the match search and the swaps, and O(n) space. The page caps the string at 12 letters.',
  question: "Find the fewest adjacent swaps needed to turn a string into a palindrome.",
  approaches: [
    { name: "Greedy matching from the outside in", intuition: "For the leftmost character, find its matching character from the right, bring it to the far end by swaps, and continue inward.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two pairs', input: 'aabb' },
    { label: 'One odd letter', input: 'zyxzy' },
    { label: 'Already a palindrome', input: 'racecar' },
    { label: 'Single letter', input: 'a' },
    { label: 'Equal letters', input: 'aaaaaa' },
    { label: 'Longest allowed: 12 letters', input: 'mmxyzyxmmabc' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PalindromeSwapView run={run} step={step} />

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

export default function Problem2193Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
