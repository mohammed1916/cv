import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

// Authored for this visualizer. Each example is distinct and stays within the solver's 1-to-200 length and -1000-to-1000 value limits.
const examples = [
  { label: 'Mixed signs', input: '[3,-1,4,1,-5,9]' },
  { label: 'Increasing', input: '[1,2,3,4,5]' },
  { label: 'Single value', input: '[-7]' },
  { label: 'Repeated values', input: '[5,5,5,5]' },
  { label: 'Value limits', input: '[-1000,1000,-1000,1000]' },
  { label: 'Long run: 60 values', input: '[-934,696,-997,169,149,482,-672,-896,-798,-203,61,-246,400,-683,-921,-331,-164,450,587,170,423,111,-487,-124,-459,-862,551,643,-740,-683,281,348,32,-917,-528,763,859,48,526,145,-926,488,-334,-15,451,626,-881,903,880,886,-457,-224,423,-742,-638,829,-23,475,-688,224]' },
]

const definition = {
  question: 'Return the running sum of an array.',
  approaches: [
    { name: 'Prefix sum', intuition: 'Add each value to the running total and store it.', time: 'O(n)', space: 'O(n)' },
  ],
  number: '1480', phases, parse: parseInput, build: buildTrace, code, python, examples,
  inputLabel: 'Array of integers (JSON)',
  url: 'https://leetcode.com/problems/running-sum-of-1d-array/',
  complexity: 'O(n) time and O(n) space for the output.',
}

const renderVisual = ({ run, step }) => {
      const s = step.snapshot
      return <>
        <IndexedSequence label="Input values" length={run.input.length} valueAt={i => run.input[i]} active={s.index}
          roleAt={i => (i === s.index ? 'added' : i < s.result.length ? 'summed' : '')} />
        <IndexedSequence label="Running sums" length={run.input.length} valueAt={i => (i < s.result.length ? s.result[i] : '·')} active={s.index} />
        <StackLane title="Running total" items={[String(s.total)]} />
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>One pass:</strong> each answer is the previous answer plus the next value, so keeping one running total is enough.</p>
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

export default function RunningSumVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
