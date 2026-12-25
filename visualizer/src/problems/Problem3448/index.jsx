import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'setup', label: 'Prefix data', description: 'Precompute digit sums and scaled residues modulo 7.' },
    { id: 'count', label: 'Count ends', description: 'For each end digit, count the start positions that divide it.' },
    { id: 'skip', label: 'Zero digit', description: 'A zero digit is never a valid last digit.' },
    { id: 'done', label: 'Result', description: 'Report the total count.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Digit string JSON with s',
  url: 'https://leetcode.com/problems/count-substrings-divisible-by-last-digit/',
  complexity: 'O(n) time and O(1) extra space for n digits, using residue counters. The visualization caps s at 20 digits.',
  question: "Count substrings of a digit string that are divisible by their last digit.",
  approaches: [
    { name: "Residue counters", intuition: "Track counts of prefix residues modulo each digit so each substring test is a lookup.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"12936"}' },
    { label: 'Example 2', input: '{"s":"5701283"}' },
    { label: 'Example 3', input: '{"s":"1010101010"}' },
    { label: 'Single digit', input: '{"s":"7"}' },
    { label: 'Repeated digit tie', input: '{"s":"5555"}' },
    { label: 'Longest: 20 digits', input: '{"s":"90909090909090909090"}' },
    { label: 'Long run: 20 digits', input: '{"s":"21543391510585218476"}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Digits (active = end position)" length={step.digits.length} valueAt={index => step.digits[index]}
      active={step.r} roleAt={index => (step.counted[index] !== null && index <= step.r ? `+${step.counted[index]}` : '')} />
    <p>{step.count === null ? 'Choosing the next end position' : `Substrings ending here: ${step.count}`} · Total {step.total}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountSubstringsDivisibleByLastDigit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The divisibility test for each last digit depends only on a few summaries of the prefix, so each end position is counted without listing every substring.</p>
  </>} />
}
