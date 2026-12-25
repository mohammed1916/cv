import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import ShapeView from './ShapeView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2210',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of integers, e.g. [2,4,1,1,6,5]',
  url: 'https://leetcode.com/problems/count-hills-and-valleys-in-an-array/',
  complexity: 'O(n) time and O(n) space for the compressed array. The page caps the array at 14 values from 0 to 9.',
  question: "Count the hills and valleys in an array, where runs of equal neighbours count as a single position.",
  approaches: [
    { name: "Compress runs then compare neighbours", intuition: "Drop repeated neighbours, then count each index whose value is greater or smaller than both of its neighbours.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Flat plateau', input: '[4,4,4,4]' },
    { label: 'Monotone heights', input: '[1,3,3,6,8,8,9]' },
    { label: 'One hill', input: '[2,2,5,5,3]' },
    { label: 'One valley', input: '[9,9,1,1,1,6]' },
    { label: 'Shortest input', input: '[5,1,5]' },
    { label: 'Zigzag', input: '[0,9,9,1,6,6,0]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ShapeView run={run} step={step} />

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

export default function Problem2210Visualizer() {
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
