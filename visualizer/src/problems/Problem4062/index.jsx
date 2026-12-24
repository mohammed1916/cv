import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PairTransferView from './PairTransferView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '4062',
  phases: [
    { id: 'sum', label: 'Totals', description: 'Compare the sums of the two arrays.' },
    { id: 'transfer', label: 'Transfer', description: 'Fix one position with a pair operation.' },
    { id: 'done', label: 'Result', description: 'Check whether the last position matches.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with equal-length source and target arrays, e.g. {"source":[1,2,3],"target":[6,0,0]}',
  url: 'https://leetcode.com/problems/transform-array-using-pair-operations/',
  complexity: 'O(n) time and O(n) space for n values. The visualization caps each array at 12 values.',
  question: "Transform an array into the target using pair operations that keep the total unchanged.",
  approaches: [
    { name: "Invariant-based greedy", intuition: "Because the total never changes, equal totals let each position be fixed in turn using the pair operations.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Same total', input: '{"source":[1,2,3],"target":[6,0,0]}' },
    { label: 'Different total', input: '{"source":[4,1],"target":[4,2]}' },
    { label: "All zeros", input: "{\"source\":[0,0],\"target\":[0,0]}" },
    { label: "Equal arrays", input: "{\"source\":[4,4,4],\"target\":[4,4,4]}" },
    { label: "Extreme values", input: "{\"source\":[1000000000,-1000000000],\"target\":[-1000000000,1000000000]}" },
    { label: "Long run: twelve values", input: "{\"source\":[-817389248,-196383158,388565599,450014960,672122801,39706316,663595537,420145630,849688119,-704843777,486080831,-392222369],\"target\":[39706316,663595537,420145630,849688119,-704843777,486080831,-392222369,-817389248,-196383158,388565599,450014960,672122801]}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PairTransferView run={run} step={step} />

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

export default function TransformArrayPairOperationsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Answer: ${run.result}.` : ''}
        </p>
      )}
    />
  )
}
