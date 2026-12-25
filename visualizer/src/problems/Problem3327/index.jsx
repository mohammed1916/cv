import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Begin the visit at node 0.' },
    { id: 'node', label: 'Finish node', description: 'Build the node string after its children.' },
    { id: 'done', label: 'Complete', description: 'Report the palindrome answer for every node.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree (JSON object with parent and s)',
  url: 'https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/',
  complexity: 'O(n^2) time in this trace, since each node string is rebuilt. The visualization caps input at 10 nodes.',
  question: "In a tree of strings, check whether the depth-first string from each node is a palindrome.",
  approaches: [
    { name: "Rebuild each node's string", intuition: "For each node, build its depth-first string and test it for palindrome.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Own: tree of six nodes', input: '{"parent":[-1,0,1,1,2,4],"s":"bacdeb"}' },
    { label: 'Own: four nodes, two levels', input: '{"parent":[-1,0,0,2],"s":"zzyx"}' },
    { label: 'Single node', input: '{"parent":[-1],"s":"a"}' },
    { label: 'Equal letters', input: '{"parent":[-1,0,0],"s":"aaa"}' },
    { label: 'Longest chain, 10 nodes', input: '{"parent":[-1,0,1,2,3,4,5,6,7,8],"s":"abcdeabcde"}' },
    { label: 'Long run: 10 nodes', input: '{"parent":[-1,0,0,1,3,4,5,2,5,7],"s":"acbbaaaaab"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Node letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.node}
      roleAt={i => (step.answer[i] ? 'palindrome' : '')} />
    <output aria-label="Current string">{step.node >= 0 ? `Node ${step.node} string: ${step.text}` : 'Waiting for the root'}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function DfsPalindromes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Children are visited in increasing order, so each node string is its children's strings followed by its own letter.</p>
  </>} />
}
