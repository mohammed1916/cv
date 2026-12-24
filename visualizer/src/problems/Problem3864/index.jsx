import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3864,
  phases: [
    { id: 'segment', label: 'Whole', description: 'Price the segment as one piece.' },
    { id: 'choose', label: 'Choose', description: 'Keep the cheaper of whole or halves.' },
    { id: 'done', label: 'Result', description: 'Report the total cost.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s, encCost and flatCost',
  url: 'https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/',
  complexity: 'Each segment is priced once with memoisation, so the work is about the number of segments. The visual caps s at 16 characters.',
  question: "Partition a binary string into pieces at the lowest total cost, where each piece is priced flat or split into halves.",
  approaches: [
    { name: "Memoised recursion over halves", intuition: "Recursively halve each segment and take the cheaper of the flat cost or the sum of its halves.", time: "O(segments)", space: "O(segments)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"1100","encCost":2,"flatCost":1}' },
    { label: 'Halves win', input: '{"s":"0110","encCost":3,"flatCost":2}' },
    { label: 'Single zero', input: '{"s":"0","encCost":1,"flatCost":1}' },
    { label: 'Equal costs', input: '{"s":"0101","encCost":2,"flatCost":2}' },
    { label: 'Alternating, costliest encoding', input: '{"s":"0101010101010101","encCost":10,"flatCost":1}' },
    { label: 'Long run: 16 bits', input: '{"s":"0011001110011011","encCost":4,"flatCost":3}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.start}
      roleAt={i => (i === step.start ? 'l' : i === step.start + step.len - 1 ? 'r' : i > step.start && i < step.start + step.len - 1 ? (step.split ? 'split' : 'window') : '')} />
    <output aria-label="Segment cost">{`Segment ${step.start} to ${step.start + step.len - 1}: cost ${step.cost}${step.phase === 'choose' ? (step.split ? ' (split)' : ' (whole)') : ''}`}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function MinimumCostToPartitionABinaryString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>A segment with no sensitive element costs one flat charge. Otherwise it costs its length times its sensitive count times the encoding cost.</p>
    <p>An even segment can be split into equal halves, and each half is priced by the same rule, so the best cost of a segment is the smaller of keeping it whole and the best cost of its halves.</p>
  </>} />
}
