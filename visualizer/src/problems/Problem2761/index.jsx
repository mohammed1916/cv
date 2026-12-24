import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty list of pairs.' },
    { id: 'skip', label: 'Skip', description: 'This split is not two primes.' },
    { id: 'pair', label: 'Pair', description: 'Both halves of the split are prime.' },
    { id: 'done', label: 'Complete', description: 'Report all pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (JSON), from 1 to 1000',
  url: 'https://leetcode.com/problems/prime-pairs-with-target-sum/',
  complexity: 'O(n sqrt(n)) time with trial division, and O(n) output. The visualization caps input at 1000.',
  question: "Find every pair of primes whose sum is n, listing each pair once with the smaller prime first.",
  approaches: [
    { name: "Check each smaller candidate x up to n/2", intuition: "Since the partner is n minus x, only x up to half of n needs testing, and both x and n minus x must be prime.", time: "O(n sqrt(n))", space: "O(n) output" },
    { name: "Sieve of primes, then pair lookups", intuition: "Precompute primality for all values up to n once, so each pair check is constant time.", time: "O(n log log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":10}' },
    { label: 'Example 2', input: '{"n":2}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Largest n: long run', input: '{"n":1000}' },
    { label: 'Odd n', input: '{"n":7}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Smaller half x" length={Math.floor(run.input.n / 2) + 1} valueAt={i => i} active={step.index} roleAt={i => (step.pairs.some(p => p[0] === i) ? 'pair' : '')} indexOffset={0} />
    <output aria-label="Pairs">{`Pairs so far: ${step.pairs.map(p => `[${p.join(', ')}]`).join(' ') || 'none'}`}</output>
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

export default function PrimePairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each pair is determined by its smaller member x, since the larger is n minus x.</p>
    <p>Only x up to n divided by two needs checking, and both x and n minus x must be prime.</p>
  </>} />
}
