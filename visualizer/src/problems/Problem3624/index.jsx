import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import DepthForestView from './DepthForestView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import IndexedSequence from '../../components/shared/IndexedSequence'

const definition = {
  number: '3624',
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and queries ([1, l, r, k] counts, [2, idx, val] updates, positions from 0)',
  url: 'https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/',
  complexity: 'O((n + q) log n) time, since a depth takes a few popcounts and each tree touch is logarithmic, and O(n) space for the six trees. The official limit is 100000 entries and queries; the visualization caps these at 12 entries and 8 queries.',
  question: "Process updates and queries on an array, counting how many values fall in a range for each popcount-depth.",
  approaches: [
    { name: "Segment trees per depth", intuition: "Keep segment trees that count values by depth, and update a position only when its depth changes.", time: "O((n + q) log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Update changes depth', input: '{"nums":[7,8,3,1,15,6],"queries":[[1,0,5,2],[2,3,31],[1,1,4,3],[1,2,2,0]]}' },
    { label: 'Update keeps depth', input: '{"nums":[5,9,12],"queries":[[1,0,2,2],[2,1,6],[1,1,2,2]]}' },
    { label: 'Largest value, one entry', input: '{"nums":[1000000000000000],"queries":[[1,0,0,3],[2,0,1],[1,0,0,0]]}' },
    { label: 'Single entry, depth zero', input: '{"nums":[1],"queries":[[1,0,0,0]]}' },
    { label: 'Equal values', input: '{"nums":[4,4,4],"queries":[[1,0,2,1],[2,1,4]]}' },
    { label: 'Largest values in a range', input: '{"nums":[1000000000000000,1,1000000000000000],"queries":[[1,0,2,5],[2,1,1000000000000000],[1,0,2,0]]}' },
    { label: 'Long run: 12 entries, 8 queries', input: '{"nums":[746780,592866,394245,676400,35978,469202,78826,58867,533800,4661,652138,336076],"queries":[[1,0,11,3],[2,5,999999],[1,2,9,1],[2,0,7],[1,0,6,5],[1,4,8,2],[2,11,1],[1,3,11,0]]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <><IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => i === step.l ? 'l' : i === step.r ? 'r' : ''} /><DepthForestView step={step} /></>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function NumberOfIntegersWithPopcountDepthEqualToKII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Popcount shrinks numbers drastically: anything up to 10^15 has at most 50 bits, so one step leaves a number no larger than 50, and only a handful of depths are possible. That small set means one counting structure per depth is affordable.</p>
    <p>A count for depth k over l..r is then just a question to tree k: positions up to r, minus positions before l. Other depths are never looked at.</p>
    <p>An update can move a position from one tree to another, so it subtracts one from the tree of the old depth and adds one to the tree of the new depth, each in logarithmic time. Rescanning the range would be far too slow when both n and q are large.</p>
  </>} />
}
