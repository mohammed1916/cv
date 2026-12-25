import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'First address', description: 'Begin at the first address of the range.' },
    { id: 'block', label: 'Largest block', description: 'Take the biggest aligned block that still fits.' },
    { id: 'done', label: 'Covered', description: 'All addresses are covered by the blocks.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'ip and n (JSON)',
  url: 'https://leetcode.com/problems/ip-to-cidr/',
  complexity: 'O(log n) blocks of work each. The visualization accepts up to 1000 addresses.',
  question: "Cover a range of IPv4 addresses with the fewest aligned CIDR blocks.",
  approaches: [
    { name: "Greedy largest aligned block", intuition: "Repeatedly take the largest power-of-two block that starts at the current address and fits in the range.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"ip":"255.0.0.7","n":10}' },
    { label: 'One block', input: '{"ip":"10.0.0.0","n":256}' },
    { label: 'Single address', input: '{"ip":"0.0.0.0","n":1}' },
    { label: 'Last address', input: '{"ip":"255.255.255.255","n":1}' },
    { label: 'Crossing a byte boundary', input: '{"ip":"192.168.0.250","n":20}' },
    { label: 'Long run: 1000 addresses', input: '{"ip":"172.16.5.3","n":1000}' },
  ],
}

export default function IpToCidr() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="CIDR blocks so far" length={step.blocks.length} active={step.blocks.length - 1} valueAt={i => step.blocks[i]} />
    <output aria-label="Remaining">{`Next start: ${step.start ?? 'none'}, addresses left: ${step.remaining}`}</output>
  </>} renderReasoning={() => <>
    <p>A CIDR block of 2^k addresses must start at a multiple of 2^k. So from the current address, the block can be no larger than the lowest set bit allows, and no larger than what remains.</p>
    <p>Taking the largest such block each time gives the fewest blocks.</p>
  </>} />
}
