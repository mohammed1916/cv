import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort by remainder', description: 'Groups that fill whole batches are always happy; the rest are counted by remainder.' },
    { id: 'state', label: 'Remaining groups', description: 'Serve one group of some remainder from the current counts.' },
    { id: 'done', label: 'Complete', description: 'Report the happy groups.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Batches (JSON object with batchSize and groups as sizes)',
  url: 'https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/',
  complexity: 'O(b^(b-1)) memoized states in the worst case for batch size b. The visualization caps batchSize at 4 and groups at 8.',
  question: "Arrange customer groups so that as many groups as possible receive only fresh donuts.",
  approaches: [
    { name: "Memoised bitmask search", intuition: "Track the leftover donut residues in a memoised state.", time: "O(b^(b-1)) states worst case", space: "O(b^b)" },
  ],
  examples: [
    { label: 'Six groups', input: '{"batchSize":3,"groups":[1,2,3,4,5,6]}' },
    { label: 'Eight groups', input: '{"batchSize":4,"groups":[1,3,2,5,2,2,1,6]}' },
  { label: 'Single group, batch of one', input: "{\"batchSize\":1,\"groups\":[9]}" },
  { label: 'Equal groups', input: "{\"batchSize\":2,\"groups\":[3,3,3,3]}" },
  { label: 'Largest batch and groups', input: "{\"batchSize\":4,\"groups\":[9,9,9,9,9,9,9,9]}" },
  { label: 'Long run: 8 groups', input: "{\"batchSize\":3,\"groups\":[8,2,9,6,4,8,3,1]}" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Remaining groups by remainder" length={step.cnt.length}
      valueAt={i => step.cnt[i]} roleAt={i => `remainder ${i}`} active={step.cur} />
    <output aria-label="Status">{`Donuts used in this batch: ${step.cur}. ${step.message}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FreshDonuts() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A group is happy exactly when the donuts already handed out are a multiple of the batch size, so only remainders matter.</p>
    <p>Whichever group is served next determines the next leftover count; the search tries every remainder and remembers each state it has solved.</p>
  </>} />
}
