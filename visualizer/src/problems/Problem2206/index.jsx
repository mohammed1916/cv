import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import PairCountView from './PairCountView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2206',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array with an even number of integers, e.g. [6,6,2,2,9,9]',
  url: 'https://leetcode.com/problems/divide-array-into-equal-pairs/',
  complexity: 'O(n) time and O(n) space for the counts. The visualizer caps the array at 16 values from 1 to 9.',
  question: "Decide whether an array can be split into pairs of equal values.",
  approaches: [
    { name: "Count parity per value", intuition: "Every value must occur an even number of times, so count occurrences and check each count.", time: "O(n)", space: "O(n)" },
    { name: "Sort and pair neighbours", intuition: "Sort the array and check that each neighbouring pair matches.", time: "O(n log n)", space: "O(1) extra" },
  ],
  examples: [
    { label: 'Smallest pair', input: '[7,7]' },
    { label: 'Many pairs of one value', input: '[4,4,4,4,4,4]' },
    { label: 'Even length, odd count', input: '[1,1,2,3,3,3]' },
    { label: 'All distinct', input: '[2,6,9,3]' },
    { label: 'Smallest and largest values', input: '[9,1,9,1]' },
    { label: 'Two odd counts', input: '[1,1,1,2,2,2]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PairCountView run={run} step={step} />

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

export default function Problem2206Visualizer() {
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
