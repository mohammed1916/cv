import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin counting the letters of s.' },
    { id: 'letter', label: 'Letter', description: 'Sort this letter’s count into the odd or even side.' },
    { id: 'done', label: 'Complete', description: 'Subtract the smallest even count from the largest odd count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String of lowercase letters (JSON string, 3 to 30 letters)',
  url: 'https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/',
  complexity: 'O(n + 26) time and O(1) extra space. The visualization caps input at 30 letters.',
  question: "Find the largest difference between an odd letter frequency and an even letter frequency in a string.",
  approaches: [
    { name: "Count and compare", intuition: "Count every letter, then compare the largest odd count against the smallest even count.", time: "O(n + 26)", space: "O(26)" },
  ],
  examples: [
    { label: 'Odd and even counts', input: '"xxxyzz"' },
    { label: 'Ten letters, mixed counts', input: '"pqqqqrrsss"' },
    { label: 'Smallest odd and even', input: '"aab"' },
    { label: 'Counts 3 and 2 tie', input: '"aaabb"' },
    { label: 'Longest: 30 letters', input: '"aaaaaaaaaaaaaaaaaaaaaaaaaaabbc"' },
    { label: 'Long run: 30 letters', input: '"bebadaacdabaabaccdedbeceddacdb"' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.length} valueAt={i => run.input[i]} active={-1} roleAt={i => (step.letter === run.input[i] ? 'current' : '')} />
    <p aria-label="Sides">{`Largest odd count: ${step.odd || '(none yet)'}; smallest even count: ${step.even ?? '(none yet)'}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function EvenOddFrequency() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only letters that occur are considered. The answer pairs the most frequent odd-count letter with the least frequent even-count letter.</p>
  </>} />
}
