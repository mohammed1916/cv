import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity, inputLabel } from './algorithm'

const definition = {
  intuition: 'We walk the brackets and repeat one step per bracket until the last one, giving each bracket the group that matches its depth parity.',
  question: "Split a valid parentheses string into two valid strings so that the larger of their maximum depths is as small as possible.",
  approaches: [
    { name: "Depth parity assignment", intuition: "Give each bracket the group that matches the parity of its depth, so both groups stay shallow.", time: "O(n)", space: "O(n)" },
  ],
  number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, pythonLineMap,
  inputLabel, url: `https://leetcode.com/problems/${meta.slug}/`, complexity, examples,
}

export default function MaxNestingDepthTwoGroupsVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Brackets" length={run.input.length}
      valueAt={index => run.input[index]}
      roleAt={index => index === step.snapshot.current ? 'current' : ''}
      active={step.snapshot.current} />
    <IndexedSequence label="Group labels" length={run.input.length}
      valueAt={index => index < step.snapshot.groups.length ? step.snapshot.groups[index] : '·'}
      active={step.snapshot.current} />
    <p>Current depth: {step.snapshot.depth}</p>
  </>} renderReasoning={({ step }) => <>
    <p>Pairs at the same nesting level share a parity. Giving each bracket the parity of its depth splits the nesting layers alternately between the two groups, so each group stays balanced and its deepest layer is about half the original depth.</p>
    <p>{step.message}</p>
  </>} />
}
