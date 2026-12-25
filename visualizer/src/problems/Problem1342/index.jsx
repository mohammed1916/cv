import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python, phases, examples } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  question: "Count the steps to reduce a number to zero, halving if even and subtracting one otherwise.",
  approaches: [
    { name: "Simulation", intuition: "Apply the rule directly, one step at a time.", time: "O(log num)", space: "O(1)" },
  ],
  number: '1342', phases, parse: parseInput, build: buildTrace, code, python, examples,
  inputLabel: 'Whole number (for example 14)',
  url: 'https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/',
  complexity: 'O(log num) time, because every two steps at least halve the value, and O(1) extra space.',
}

export default function StepsToZeroVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ step }) => {
    const s = step.snapshot
    return <>
      <StackLane title="Current value" items={[String(s.value)]} note={s.rule ? `last rule: ${s.rule}` : undefined} />
      <StackLane title="Steps taken" items={[String(s.steps)]} />
    </>
  }} renderReasoning={({ step }) => <>
    <p><strong>Two rules:</strong> halve when even, subtract one when odd. Each halving at least halves the value, so the count stays logarithmic.</p>
    <p>{step.message}</p>
  </>} />
}
