import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import MirrorBuildView from './MirrorBuildView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2217',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  question: "For each query, find the k-th smallest palindrome of a given length, or report that it does not exist.",
  approaches: [
    { name: "Build from the first half", intuition: "A palindrome of length L is fixed by its first ceil(L / 2) digits, so construct the k-th increasing prefix and mirror it.", time: "O(q * L)", space: "O(q)" },
  ],
  examples: [
    { label: 'Odd lengths with an overflow', input: '{"queries":[1,7,28,90,900,901],"intLength":5}' },
    { label: 'Even length mirrors the half', input: '{"queries":[1,12,47,90,91],"intLength":4}' },
    { label: 'One digit', input: '{"queries":[1,5,9,10],"intLength":1}' },
    { label: 'Six digits', input: '{"queries":[3,30,300],"intLength":6}' },
    { label: 'Smallest query', input: '{"queries":[1],"intLength":1}' },
    { label: 'Largest values: six digits', input: '{"queries":[1000,999,500,1,250,777],"intLength":6}' },
    { label: 'Long run: six queries', input: '{"queries":[12,345,678,901,234,567],"intLength":6}' },
  ],
  inputLabel: 'Object with queries and intLength (JSON)',
  url: 'https://leetcode.com/problems/find-palindrome-with-fixed-length/',
  complexity: 'O(q * h) time for q queries and h = ceil(intLength / 2) digits per answer. The visualization caps the length at 6 and queries at 1000.',
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MirrorBuildView intLength={run.input.intLength} h={run.frames[0].h} step={step} />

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

export default function Problem2217Visualizer() {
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
