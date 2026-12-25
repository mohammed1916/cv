import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Check', description: 'Is the permutation already sorted?' },
    { id: 'try', label: 'Candidate k', description: 'Search the arrangements reachable with this k.' },
    { id: 'done', label: 'Result', description: 'Report the largest working k.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (a permutation of 0 to n minus 1, up to 7 values)',
  url: 'https://leetcode.com/problems/maximum-k-to-sort-a-permutation/description/',
  complexity: 'Teaching search: up to n candidate values, each exploring at most n! arrangements. Not the efficient route for large n.',
  question: "Find the largest k for which allowed swaps can sort a permutation.",
  approaches: [
    { name: "Test candidate k values", intuition: "Check each candidate k by searching over the reachable arrangements.", time: "O(n * n!)", space: "O(n!)" },
  ],
  examples: [
    { label: 'Invented example', input: '{"nums":[2,0,1]}' },
    { label: 'Already sorted', input: '{"nums":[0,1]}' },
    { label: 'One value', input: '{"nums":[0]}' },
    { label: 'Already in order', input: '{"nums":[0,1,2,3,4,5,6]}' },
    { label: 'Reverse order', input: '{"nums":[6,5,4,3,2,1,0]}' },
    { label: 'Long run: 7 values', input: '{"nums":[0,1,4,6,5,2,3]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="arrangement" length={step.arrangement.length} valueAt={i => step.arrangement[i]} active={-1}
    roleAt={() => ''} />
  <output aria-label="Candidate check">{step.k === null ? 'no candidate yet' : `k = ${step.k}${step.ok === undefined ? '' : step.ok ? ' sorts' : ' is stuck'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumKToSortAPermutation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>A trade is allowed only when the bitwise AND of its pair is exactly k, so the answer is the largest k whose allowed trades can reach the sorted order.</p>
    <p>The visualization enumerates reachable arrangements by breadth-first search, which is exact but only practical for a few values.</p>
    <p>This teaching model is knowledge-derived and not verified against the official judge.</p>
  </>} />
}
