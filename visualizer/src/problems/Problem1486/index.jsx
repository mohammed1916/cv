import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python, phases, examples } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  question: "Compute the XOR of an arithmetic-style sequence start + 2i for i below n.",
  approaches: [
    { name: "Running XOR", intuition: "Generate each value and XOR it into one accumulator.", time: "O(n)", space: "O(1)" },
  ],
  number: '1486', phases, parse: parseInput, build: buildTrace, code, python, examples,
  inputLabel: 'Object with n and start (JSON)',
  url: 'https://leetcode.com/problems/xor-operation-in-an-array/',
  complexity: 'O(n) time and O(1) extra space for the running XOR.',
  intuition: 'Each value depends only on its position, and XOR cancels pairs of equal bits. One accumulator is enough, so the array never has to be stored.',
}

const renderVisual = ({ run, step }) => {
      const s = step.snapshot
      const n = run.input.n
      return <>
        <IndexedSequence label="Array: start + 2i" length={n} valueAt={i => (i < s.values.length ? s.values[i] : `${run.input.start} + 2·${i}`)}
          active={s.index} roleAt={i => (i < s.values.length ? 'added' : '')} />
        <StackLane title="Running XOR" items={[String(s.result)]} />
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>Build then XOR:</strong> the array is never needed in full; each value can be XOR-ed in as it is produced.</p>
      <p>{step.message}</p>
    </>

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

export default function XorArrayVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
