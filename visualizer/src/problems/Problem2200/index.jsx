import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import WindowMarkView from './WindowMarkView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2200',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with nums, key and k, e.g. {"nums":[7,2,7,0,0,2,1,7],"key":7,"k":2}',
  url: 'https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/',
  complexity: 'O(n * k) time in this window walk, or O(n) with a sweep. The page caps the length at 14 and values at 9.',
  question: "Return every index within distance k of some index that holds a given key value, in increasing order.",
  approaches: [
    { name: "Mark neighbourhoods around keys", intuition: "For each key position, mark every index within distance k, then collect the marked indices in order.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Sparse keys', input: '{"nums":[7,2,7,0,0,2,1,7],"key":7,"k":2}' },
    { label: 'Constant run', input: '{"nums":[1,1,1,1],"key":1,"k":1}' },
    { label: 'Key at both ends', input: '{"nums":[9,0,0,0,0,0,9],"key":9,"k":2}' },
    { label: 'Wide mixed', input: '{"nums":[5,1,6,5,0,2,5,4,3,5],"key":5,"k":3}' },
    { label: 'Single element', input: '{"nums":[4],"key":4,"k":0}' },
    { label: 'Radius zero, repeats', input: '{"nums":[0,3,0,8,0,3],"key":3,"k":0}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <WindowMarkView run={run} step={step} />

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

export default function Problem2200Visualizer() {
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
