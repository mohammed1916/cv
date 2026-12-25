import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'No change', description: 'Count the partitions of the string as given.' },
    { id: 'try', label: 'Try a change', description: 'Replace one letter and count the partitions of the new string.' },
    { id: 'done', label: 'Complete', description: 'Report the most partitions over all candidates.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters) and k (JSON)',
  url: 'https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/',
  complexity: 'O(26 * n^2) time in this trace, which tries every single change and rescans; the Python version does the same. The visualization caps s at 8 letters.',
  question: "Count the partitions of a string into pieces with at most k distinct letters, allowing one character change.",
  approaches: [
    { name: "Greedy cut with one-change search", intuition: "Scan greedily cutting when a piece would exceed k distinct letters, and try the single change that gives the most cuts.", time: "O(26\u00b7n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six letters, k of four', input: '{"s":"qwerty","k":4}' },
    { label: 'Four letters, k at maximum', input: '{"s":"zxcv","k":26}' },
    { label: "Single letter", input: '{"s":"a","k":1}' },
    { label: "Largest k", input: '{"s":"zyxwvuts","k":26}' },
    { label: "Repeated letters", input: '{"s":"abab","k":2}' },
    { label: "Long run: 8 letters", input: '{"s":"vdbbvfqe","k":5}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="String with the candidate change" length={step.candidate.length} valueAt={i => step.candidate[i]}
      active={step.position} roleAt={i => (i === step.position ? 'changed' : '')} />
    <output aria-label="Partitions">{step.phase === 'done' ? `Answer: ${run.result}` : `Candidate gives ${step.count}; best ${step.best}, with k = ${run.input.k}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MaximizePartitionsAfterOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The operations cut the string greedily: each partition is the longest prefix with at most k distinct letters.</p>
    <p>Only one letter may change, and it changes before any partition is cut, so every single change is tried and the best count kept.</p>
  </>} />
}
