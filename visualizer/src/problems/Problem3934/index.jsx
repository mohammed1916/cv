import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import WindowCompareView from './WindowCompareView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3934',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of 1 to 12 integers from 1 to 100',
  url: 'https://leetcode.com/problems/smallest-unique-subarray/',
  complexity: 'O(n^3) time in this direct comparison and O(1) extra space. The visualization caps the array at 12 values.',
  question: "Find the length of the shortest subarray that occurs at exactly one starting position in the array.",
  approaches: [
    { name: "Longest agreement per start", intuition: "For each start, find the longest match with another start; the shortest unique window is one longer, and the minimum over starts is the answer.", time: "O(n^3)", space: "O(1)" },
  ],
  examples: [
    { label: 'Repeated run', input: '[4, 4, 4]' },
    { label: 'Mixed values', input: '[1, 2, 1, 2, 3]' },
    { label: 'Single value', input: '[9]' },
    { label: 'Long equal run', input: '[2,2,2,2,2,2]' },
    { label: 'Largest values alternating', input: '[1,100,1,100,1,100,1,100,1,100,1,100]' },
    { label: 'Long run: 12 items', input: '[12,61,96,89,82,88,74,71,4,35,87,43]' },
  ],
}

const renderTrace = ({ run, step }) => <WindowCompareView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function Problem3934Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
