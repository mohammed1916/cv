import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the root with no best path.' },
    { id: 'visit', label: 'Combine', description: 'Join the two longest chains from children whose letters differ.' },
    { id: 'done', label: 'Complete', description: 'Report the longest path.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with parent and s (lowercase letters), for example {"parent":[-1,0,0,1],"s":"abac"}',
  url: 'https://leetcode.com/problems/longest-path-with-different-adjacent-characters/',
  complexity: 'O(n) time and O(n) space for the child lists and recursion. The visualization caps input at 12 nodes.',
  question: "Find the longest path in a tree where no two adjacent nodes share the same character.",
  approaches: [
    { name: "Depth-first search with the top two child chains", intuition: "For each node, combine the two longest valid chains from its children and keep the best total.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: chain with two branches', input: '{"parent":[-1,0,1,1,3],"s":"zyxwq"}' },
    { label: 'Own: six nodes, repeated letters', input: '{"parent":[-1,0,1,2,2,3],"s":"qpqrsq"}' },
    { label: 'Single node', input: '{"parent":[-1],"s":"a"}' },
    { label: 'Equal letters', input: '{"parent":[-1,0,0,0],"s":"aaaa"}' },
    { label: 'Long run: twelve nodes', input: '{"parent":[-1,0,0,1,1,2,3,3,4,6,6,8],"s":"abcabcabcaba"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters by node" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.node ?? -1} roleAt={i => (step.chains[i] !== undefined ? `chain ${step.chains[i]}` : '')} />
    <output aria-label="Best path">{`Best path so far: ${step.best} nodes`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestDifferentPath() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A path that turns at node v joins two downward chains. Each chain may only start with a child whose letter differs from v.</p>
    <p>Each node therefore reports one chain upward, and the best path through it uses its two longest usable chains.</p>
  </>} />
}
