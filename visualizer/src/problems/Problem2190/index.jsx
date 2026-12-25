import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import FollowView from './FollowView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2190',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with nums and key, e.g. {"nums":[3,7,3,7,7],"key":3}',
  url: 'https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/',
  complexity: 'O(n) time and O(n) space for the follower counts. The visualization caps the array at 14 values.',
  question: "Return the value that most often follows a given key in an array.",
  approaches: [
    { name: "Count adjacent pairs", intuition: "For each adjacent pair where the first value is the key, count the second value and return the most frequent.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Authored: tally of followers', input: '{"nums":[3,7,3,7,7],"key":3}' },
    { label: 'Authored: key repeats', input: '{"nums":[4,4,4,9],"key":4}' },
    { label: 'Authored: zero follows key', input: '{"nums":[5,0,5,0,6],"key":5}' },
    { label: 'Authored: leader changes', input: '{"nums":[1,3,1,4,1,4,1,3,1,3],"key":1}' },
    { label: 'Authored: non-adjacent followers', input: '{"nums":[2,8,8,2,9,2,9,9],"key":2}' },
    { label: 'Authored: two values', input: '{"nums":[200,0],"key":200}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <FollowView run={run} step={step} />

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

export default function Problem2190Visualizer() {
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
