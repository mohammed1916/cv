import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases, examples, complexity, inputLabel } from './algorithm'
import { Sequence, Vars } from './SeqKit'

const definition = {
  intuition: "We copy the address one character at a time, and repeat until the last character, writing [.] wherever a dot appears.",
  question: "Replace every dot in an IPv4 address with the marker [.].",
  approaches: [
    { name: "Scan and copy", intuition: "Copy each character, substituting the marker for each dot.", time: "O(n)", space: "O(n)" },
  ],
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python, inputLabel, complexity, examples,
  url: `https://leetcode.com/problems/${meta.slug}/`,
}

export default function DefangVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ run, step }) => {
      const s = step.snapshot
      const pointers = s.index >= 0 && s.index < s.address.length ? { read: s.index } : {}
      return <>
        <Sequence label="Input address" values={[...s.address]} pointers={pointers} />
        <Sequence label="Output so far" values={[...s.rendered]} marks={{}} />
        <Vars vars={{ 'read position': s.index >= 0 ? s.index : null, 'output length': s.rendered.length }} />
        <output aria-label="Result">{step.phase === 'done' ? `Result: ${run.result}` : step.message}</output>
      </>
    }}
    renderReasoning={() => <p>Digits pass through unchanged, and each separator is replaced by three characters. The output is longer than the input, so the rewrite is built into a new string.</p>} />
}
