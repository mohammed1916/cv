import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases, examples, complexity, inputLabel } from './algorithm'
import { Sequence, Vars } from './SeqKit'

const definition = {
  question: "Find the largest string that divides both given strings evenly.",
  intuition: "We do this step and repeat it until the two lengths reach 0. Check that both joined orders match, then let Euclid find the block length.",
  approaches: [
    { name: "Concatenation equality with Euclid", intuition: "Two strings share a base exactly when a+b equals b+a; the base length is the gcd of the two lengths.", time: "O(n + m)", space: "O(n + m)" },
  ],
  number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`, complexity, examples,
}

export default function RepeatedBaseVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const { first, second, a, b, joinedFirst, joinedSecond } = step.state
    const matches = joinedFirst === joinedSecond
    const marks = {}
    if (matches && a) for (let i = 0; i < a; i++) marks[i] = 'window'
    return <>
      <Sequence label="first (block shaded when a shared base exists)" values={[...first]} marks={marks} />
      <Sequence label="second" values={[...second]} marks={marks} />
      <Vars vars={{ 'first + second': joinedFirst, 'second + first': joinedSecond, 'base length a': matches ? a : null, 'Euclid remainder b': matches ? b : null, 'copies of base in first': matches && a ? first.length / a : null, 'copies of base in second': matches && a ? second.length / a : null }} />
      <p aria-label="Order check">{matches ? 'The two orders match, so both strings are built from one block.' : 'The two orders differ, so no shared block exists.'}</p>
      <output aria-label="Result">{step.phase === 'done' ? `Result: "${run.result}"` : step.message}</output>
    </>
  }} renderReasoning={() => <>
    <p><strong>Commuting test:</strong> if the two joined orders are equal, both strings are built from one common block.</p>
    <p><strong>Largest block:</strong> the block length must divide both lengths, so the largest one is their greatest common divisor, found with Euclid.</p>
  </>} />
}
