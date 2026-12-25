import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import BitCounterView from './BitCounterView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums: one value once, one value twice, the rest three times',
  url: 'https://leetcode.com/problems/once-twice/',
  complexity: 'O(n) time with two passes and O(1) extra space: six integers. The official length is up to 100,000; the visualization caps nums at 24 entries.',
  question: "In an array where every value appears once, twice, or three times, find the values that appear exactly once and exactly twice.",
  approaches: [
    { name: "Bit counting by position", intuition: "Count set bits in each position modulo 3 and rebuild the single and double values from the leftover bits.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Shared bits cancel', input: '{"nums":[5,9,7,9,7,9]}' },
    { label: 'No shared bits', input: '{"nums":[12,6,12,12,1,6]}' },
    { label: 'Negative and zero', input: '{"nums":[0,-2,4,-2,4,4]}' },
    { label: 'Smallest size', input: '{"nums":[8,2,2]}' },
    { label: 'Extreme 32-bit values', input: '{"nums":[2147483647,-2147483648,-2147483648]}' },
    { label: 'Several triple values', input: '{"nums":[3,3,3,4,4,8,8,8,1]}' },
    { label: 'Single value last', input: '{"nums":[7,7,7,9,9,2]}' },
    { label: 'Long run: 24 entries', input: '{"nums":[-1067940719,-1061298124,-1068059671,-1067725470,-1061298124,-1070219729,-1067940719,-1058275631,-1068059671,-1070219729,-1063183605,-1062964566,-1068059671,-1062964566,-1068200745,-1070219729,-1067940719,-1058275631,-1061298124,-1062964566,-1068200745,-1068200745,-1067725470,-1058275631]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <BitCounterView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function OnceTwice() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Treat each bit position as a small counter that runs 0, 1, 2, 0. Values seen three times add a multiple of 3 to every column, so they erase themselves. Only the two special values leave anything behind.</p>
    <p>A column can still mislead. If both special values have a 1 there, the counts are 1 and 2, the total is 3 and the column reads 0. So one pass only reveals where the two values differ, not the values themselves.</p>
    <p>That is enough. Pick one differing bit and split the array by it. Equal values stay together, so each group keeps its triples and exactly one special value. Nothing can cancel inside a group: the once value appears in that group's ones mask and the twice value in its twos mask.</p>
  </>} />
}
