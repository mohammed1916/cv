import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No palindrome-able pairs counted yet.' },
    { id: 'pair', label: 'Pair', description: 'Read the letters on the path between u and v.' },
    { id: 'done', label: 'Result', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with parent (parent[0] = -1, parents come earlier) and s (letters a to e)',
  url: 'https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/',
  complexity: 'O(n^3) time in this pair-by-pair version. The visualization caps the tree at 10 nodes.',
  question: "Count the pairs of tree nodes whose connecting path, read as letters, can be rearranged into a palindrome.",
  approaches: [
    { name: "Check each pair path with letter parity", intuition: "A string can form a palindrome when at most one letter has an odd count, so tally letter parity along each path.", time: "O(n^3) in the pair-by-pair version", space: "O(n)" },
    { name: "Root-to-node parity masks", intuition: "Store a 26-bit parity mask per node; a path is valid when the masks of its endpoints differ by at most one bit.", time: "O(n 2^26) worst case, O(n 26) with a counter", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"parent":[-1,0,0],"s":"aba"}' },
    { label: 'Two nodes', input: '{"parent":[-1,0],"s":"ab"}' },
    { label: 'Single root', input: '{"parent":[-1],"s":"a"}' },
    { label: 'Equal letters', input: '{"parent":[-1,0,0,0],"s":"aaaa"}' },
    { label: 'Boundary: 10-node chain', input: '{"parent":[-1,0,1,2,3,4,5,6,7,8],"s":"abcdeabcde"}' },
    { label: 'Long run: 10 nodes', input: '{"parent":[-1,0,1,1,0,3,2,1,0,2],"s":"cbbaadcdbc"}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const roles = {}
    step.path.forEach(x => { roles[x] = 'target' })
    if (step.u >= 0) roles[step.u] = 'focus'
    if (step.v >= 0) roles[step.v] = 'new'
    return <>
      <RootedTreeDiagram root={run.root} roles={roles} title="Tree (node ids)" />
      <IndexedSequence label="Letters by node" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.v ?? -1} roleAt={i => (step.path.includes(i) ? 'path' : '')} />
      <output aria-label="Path letters">{step.u < 0 ? `Pairs counted: ${step.count}` : `Path ${step.u} to ${step.v} reads "${step.text}": ${step.ok ? 'palindrome-able' : 'not'}. Count ${step.count}`}</output>
    </>
  }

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

export default function CountPalindromePaths() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A string can be rearranged into a palindrome exactly when at most one letter occurs an odd number of times.</p>
    <p>Each pair is checked by collecting the letters along its path, which includes both ends.</p>
  </>} />
}
