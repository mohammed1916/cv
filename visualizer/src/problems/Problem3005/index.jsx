import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty tally.' },
    { id: 'tally', label: 'Tally', description: 'Count one more occurrence of this value.' },
    { id: 'top', label: 'Largest count', description: 'Find the highest frequency.' },
    { id: 'sum', label: 'Add matches', description: 'Add the elements of each value that has the largest frequency.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers 1 to 5 (JSON array, up to 12 entries)',
  url: 'https://leetcode.com/problems/count-elements-with-maximum-frequency/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 12 entries.',
  question: "Count the array elements whose value has the maximum frequency.",
  approaches: [
    { name: "Frequency count", intuition: "Count the frequency of each value, find the maximum, and add the counts of values that reach it.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Eight values up to five', input: '[3,1,4,1,5,2,4,2]' },
    { label: 'All distinct', input: '[1,2,3,4,5]' },
    { label: "Single value", input: '[5]' },
    { label: "Equal values at max length", input: '[3,3,3,3,3,3,3,3,3,3,3,3]' },
    { label: "Alternating extremes", input: '[1,5,1,5,1,5,1,5,1,5,1,5]' },
    { label: "Long run: 12 values", input: '[5,5,2,3,3,5,5,4,5,1,4,3]' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={step.index ?? -1}
      roleAt={i => (i <= step.index ? 'seen' : '')} />
    <p aria-label="Counts">{`Counts: ${Object.entries(step.counts ?? {}).map(([v, c]) => `${v} x${c}`).join(', ') || '(none)'}`}</p>
    <p aria-label="Total">{`Largest frequency: ${step.top || '(not yet)'}; total: ${step.total}`}</p>
    <output aria-label="Status">{step.message}</output>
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

export default function CountMaxFrequency() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>An element counts toward the answer exactly when its value has the largest frequency, so the answer is the sum of those frequencies.</p>
  </>} />
}
