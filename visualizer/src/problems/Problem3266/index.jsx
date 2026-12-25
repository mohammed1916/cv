import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The values before any multiplication.' },
    { id: 'multiply', label: 'Multiply', description: 'Multiply the first smallest value by the multiplier.' },
    { id: 'done', label: 'Complete', description: 'Reduce every value modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [...], "k": operations, "multiplier": factor}',
  url: 'https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/',
  complexity: 'O(n log n + n log k) time for the real limits, using a heap and one round-robin pass. The visualization simulates up to 30 operations exactly.',
  question: "Apply k operations that each multiply the smallest value, then report the final array modulo a bound.",
  approaches: [
    { name: "Heap with round-robin pass", intuition: "Use a min-heap to pick the smallest value, and once every value is large enough, finish with one round-robin pass.", time: "O(n log n + n log k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed values, k eleven', input: '{"nums":[6,14,3,9,2],"k":11,"multiplier":2}' },
    { label: 'Example 2', input: '{"nums":[1,2],"k":3,"multiplier":4}' },
    { label: 'Single number', input: '{"nums":[7],"k":1,"multiplier":1}' },
    { label: 'Equal values tie', input: '{"nums":[1,1,1],"k":5,"multiplier":2}' },
    { label: 'Largest k and multiplier', input: '{"nums":[20,1,20,1,20,1,20,1],"k":30,"multiplier":5}' },
    { label: 'Long run: eight generated values, 25 steps', input: '{"nums":[12,9,14,11,12,13,6,15],"k":25,"multiplier":3}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Values (exact)" length={step.values.length} valueAt={i => step.values[i]} active={step.picked} />
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FinalArrayStateII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Once the smallest value times the multiplier exceeds the largest value, each multiplication moves the smallest to the top, so the values take turns in sorted order.</p>
    <p>The answer is only needed modulo 1000000007, so the large powers are computed with modular exponentiation.</p>
  </>} />
}
