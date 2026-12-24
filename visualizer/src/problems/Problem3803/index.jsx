import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3803,
  phases: [
    { id: 'prefix', label: 'Prefix', description: 'Extend the prefix by one letter and update the distinct count.' },
    { id: 'done', label: 'Result', description: 'Report how many prefixes were residues.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters)',
  url: 'https://leetcode.com/problems/count-residue-prefixes/',
  complexity: 'O(n) time with a set of at most 26 letters.',
  question: "Count the prefixes of a string whose number of distinct letters is congruent to their length modulo 3.",
  approaches: [
    { name: "Grow prefixes with a set", intuition: "Add letters one at a time, tracking the distinct count in a set of at most 26 letters.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Short word', input: '{"s":"xyz"}' },
    { label: 'Repeats', input: '{"s":"aabbaa"}' },
    { label: 'One letter', input: '{"s":"a"}' },
    { label: 'Repeated letter', input: '{"s":"aaaa"}' },
    { label: '30 characters, all letters once and then four more', input: '{"s":"abcdefghijklmnopqrstuvwxyzabcd"}' },
    { label: 'Long run: 30 letters', input: '{"s":"bridqclskonuvtktmkajhboopuisbv"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.at}
      roleAt={i => (step.at >= 0 && i <= step.at ? 'prefix' : '')} />
    <output aria-label="Prefix check">{step.at >= 0
      ? `length ${step.length}, distinct ${step.distinct}, length mod 3 ${step.length % 3}: ${step.residue ? 'residue' : 'not residue'}; count ${step.count}`
      : `count ${step.count}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountResiduePrefixes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A prefix is a residue when its number of distinct letters equals its length modulo 3.</p>
    <p>Each prefix differs from the previous one by a single appended letter, so one set of seen letters can be extended rather than rebuilt.</p>
  </>} />
}
