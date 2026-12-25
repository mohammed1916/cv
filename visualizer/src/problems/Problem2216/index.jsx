import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import KeptView from './KeptView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2216',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of integers, e.g. [2,5,2,5,1]',
  url: 'https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/',
  complexity: 'O(n) time and O(n) space for the kept list. The visualization caps the array at 14 values from 0 to 5.',
  question: "Find the fewest deletions needed to make an array beautiful: even length and no equal neighbours at even indices.",
  approaches: [
    { name: "Greedy keep", intuition: "Scan left to right, keeping a value only when it differs from the last kept value at an even position, and remove one more if the length is odd.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Pairs already fine', input: '[2,5,2,5]' },
    { label: 'Run of three', input: '[3,3,3,4]' },
    { label: 'Trailing value', input: '[4,0,1]' },
    { label: 'Zero mix', input: '[0,0,5,0,5,5]' },
    { label: 'Single value', input: '[4]' },
    { label: 'All equal', input: '[5,5,5,5,5]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <KeptView run={run} step={step} />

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

export default function Problem2216Visualizer() {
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
