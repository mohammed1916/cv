import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import FrequencyComparison from '../../components/shared/FrequencyComparison'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The collection starts empty.' },
    { id: 'step', label: 'Apply step', description: 'Add or remove copies of one ID, then read the largest count.' },
    { id: 'done', label: 'Complete', description: 'Report the answer for every step.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: { "nums": IDs, "freq": signed changes }',
  url: 'https://leetcode.com/problems/most-frequent-ids/',
  complexity: 'O(n * log n) with a heap, or O(n) expected with a count map and a count-of-counts table.',
  question: "After each step that changes the count of an ID, report the count of the most frequent ID.",
  approaches: [
    { name: "Count map with count-of-counts", intuition: "Keep a running count per ID and how many IDs hold each count, so the maximum is read without a rescan.", time: "O(n)", space: "O(n)" },
    { name: "Max-heap of counts", intuition: "Push each updated count into a heap and skip stale entries when reading the top.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Add then remove one ID', input: '{"nums":[2,5,5,2],"freq":[3,2,-2,-1]}' },
    { label: 'Interleaved IDs', input: '{"nums":[1,3,1,3],"freq":[2,4,-1,-4]}' },
    { label: "Single insert", input: "{\"nums\":[3],\"freq\":[2]}" },
    { label: "Equal IDs cancel out", input: "{\"nums\":[1,1,2,2],\"freq\":[2,-2,1,1]}" },
    { label: "Largest changes on one ID", input: "{\"nums\":[6,6,6,6,6,6,6,6,6,6],\"freq\":[5,5,5,-5,-5,-5,5,-5,5,-5]}" },
    { label: "Long run: 10 steps", input: "{\"nums\":[3,1,1,1,1,3,1,1,5,3],\"freq\":[3,3,5,5,3,5,3,3,3,4]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Step ID" length={run.input.nums.length} valueAt={i => `${run.input.nums[i]} ${run.input.freq[i] > 0 ? '+' : ''}${run.input.freq[i]}`} active={step.index} roleAt={i => (i < step.index ? 'applied' : '')} />
    <FrequencyComparison leftTitle="Counts now" rightTitle="Counts before" left={step.counts} right={step.before} />
    <output aria-label="Answers so far">{`Answers so far: [${step.answer.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MostFrequentIds() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each step changes one ID by a known amount, so a running count per ID is enough.</p>
    <p>An ID whose count returns to zero must leave the table, otherwise it would still be considered as a maximum.</p>
  </>} />
}
