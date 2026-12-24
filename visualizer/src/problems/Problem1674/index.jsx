import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Targets', description: 'Every common sum from 2 to twice the limit is a candidate.' },
    { id: 'pair', label: 'Pair', description: 'Each mirrored pair adds 2 moves, minus 1 on a range of sums, minus 1 at its own sum.' },
    { id: 'scan', label: 'Scan', description: 'A running sum gives the total cost of every target.' },
    { id: 'done', label: 'Complete', description: 'Report the cheapest target.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and limit (JSON)',
  url: 'https://leetcode.com/problems/minimum-moves-to-make-array-complementary/',
  complexity: 'O(n + limit) time and O(limit) space. The visualization caps input at 12 values and limit 10.',
  question: "Change the fewest values so that every mirrored pair sums to one common target between 2 and twice the limit.",
  approaches: [
    { name: "Difference array over sums", intuition: "Score every candidate sum by adding its cost changes to a difference array, then take the cheapest.", time: "O(n + limit)", space: "O(limit)" },
  ],
  examples: [
    { label: 'Six values, limit five', input: '{"nums":[1,4,4,2,5,3],"limit":5}' },
    { label: 'Duplicates at the ends', input: '{"nums":[3,1,1,3,2,2],"limit":3}' },
    { label: 'Pair at limit', input: '{"nums":[1,1],"limit":1}' },
    { label: 'Equal values', input: '{"nums":[2,2,2,2],"limit":2}' },
    { label: 'Longest allowed, limit 10', input: '{"nums":[10,1,10,1,10,1,10,1,10,1,10,1],"limit":10}' },
    { label: 'Long run: 12 values', input: '{"nums":[5,7,1,5,7,7,4,4,5,4,6,2],"limit":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Moves for each target sum" length={2 * run.input.limit + 1} valueAt={i => step.costs?.[i] ?? '·'} active={step.index} indexOffset={0} />
    <output aria-label="Best">{`Cheapest so far: ${step.phase === 'done' ? run.result : '(scanning)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumComplementaryMoves() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each mirrored pair fixes its own cost curve over target sums, so the total can be built as a sum of range updates.</p>
    <p>A pair whose sum already equals the target costs 0 moves, one that can be fixed by changing one value costs 1, and otherwise it costs 2.</p>
  </>} />
}
