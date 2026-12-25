import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare the suffix counts.' },
    { id: 'suffix', label: 'Suffix pass', description: 'Count distinct values from the right.' },
    { id: 'prefix', label: 'Prefix pass', description: 'Subtract the suffix count.' },
    { id: 'done', label: 'Complete', description: 'Return the difference array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'List of integers from 1 to 50, JSON',
  url: 'https://leetcode.com/problems/find-the-distinct-difference-array/',
  complexity: 'O(n) time and O(n) space with hash sets. The visualization caps input at 20 values.',
  question: "Given an array, return for each index the number of distinct values to its left minus the number of distinct values to its right.",
  approaches: [
    { name: "Prefix and suffix sets", intuition: "Build the distinct counts from the left and the right, and subtract them at each index.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six distinct values', input: '[10,4,15,2,8,6]' },
    { label: 'Repeated values', input: '[7,7,1,9]' },
    { label: 'Single value', input: '[7]' },
    { label: 'Equal values', input: '[3,3,3,3]' },
    { label: 'Largest: 20 values of 50', input: '[50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50]' },
    { label: 'Long run: 20 values', input: '[30,4,44,8,24,46,38,38,28,41,25,42,13,30,24,34,28,6,5,2]' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label='nums' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FindTheDistinctDifferenceArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A distinct count for each prefix can grow only as the scan moves right, so one pass from each side builds both arrays.</p>
    <p>Suffix counts are computed first so the prefix pass can read them without a second scan.</p>
  </>} />
}
