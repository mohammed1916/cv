import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Singles', description: 'Each number starts a one-element arrangement.' },
    { id: 'extend', label: 'Extend', description: 'Grow arrangements of a subset by one divisible neighbour.' },
    { id: 'done', label: 'Complete', description: 'Sum the arrangements that use every number.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a distinct array nums (JSON)',
  url: 'https://leetcode.com/problems/special-permutations/',
  complexity: 'O(2^n * n^2) time and O(2^n * n) space. The visualization caps nums at 8 entries.',
  question: "Given an array, count the permutations where each adjacent pair has one divisible by the other, modulo a prime.",
  approaches: [
    { name: "Bitmask DP", intuition: "Track the set of used numbers and the last number, extending the permutation one value at a time.", time: "O(2^n * n^2)", space: "O(2^n * n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,4,3]}' },
    { label: 'Powers of two', input: '{"nums":[2,4,8]}' },
    { label: 'Two values', input: '{"nums":[3,6]}' },
    { label: 'Smallest pair', input: '{"nums":[1,2]}' },
    { label: 'Largest values', input: '{"nums":[100,99,98,97,96,95,94,93]}' },
    { label: 'Long run: 8 distinct values', input: '{"nums":[7,8,65,42,23,100,89,94]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers in the subset" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
      active={-1} roleAt={i => ((step.mask >> i) & 1 ? 'in subset' : '')} />
    <output aria-label="Subset">{`Subset bits: ${step.mask.toString(2).padStart(run.input.nums.length, '0')}, valid arrangements: ${step.total}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SpecialPermutations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A permutation is special when each adjacent pair has one number dividing the other, so only the last number placed matters for the next step.</p>
    <p>Tracking the used numbers as a bitmask and the last number gives a table with 2^n * n states.</p>
  </>} />
}
