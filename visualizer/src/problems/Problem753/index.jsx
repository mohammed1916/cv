import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecursiveCallTree from '../../components/shared/RecursiveCallTree'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'De Bruijn graph', description: 'Model passwords as edges between length n-1 nodes.' },
    { id: 'visit', label: 'Take edge', description: 'Mark an unused password and recurse into its target node.' },
    { id: 'skip', label: 'Node exhausted', description: 'Every outgoing edge of this node is used.' },
    { id: 'emit', label: 'Emit digit', description: 'After returning from an edge, append its digit to the answer.' },
    { id: 'done', label: 'Complete', description: 'Append the starting prefix and return.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'n and k (JSON)',
  url: 'https://leetcode.com/problems/cracking-the-safe/',
  complexity: 'O(k^n) edges visited, each with O(n) string work. The visualization caps k^n at 500.',
  intuition: "We take an unused password, follow it to the next node, and repeat until every outgoing password of a node is used.",
  question: "Build the shortest string that contains every password of a given length and alphabet as a substring.",
  approaches: [
    { name: "Hierholzer Eulerian cycle", intuition: "Walk an Eulerian cycle of the de Bruijn graph with Hierholzer DFS to build the shortest string.", time: "O(k^n)", space: "O(k^n)" },
  ],
  examples: [{ label: 'Five symbols, two wide', input: '{"n":2,"k":5}' }, { label: 'Four symbols, three wide', input: '{"n":3,"k":4}' }, { label: 'Three digits', input: '{"n": 3, "k": 3}' }, { label: 'Single digit', input: '{"n":1,"k":1}' }, { label: 'One-symbol alphabet', input: '{"n":3,"k":1}' }, { label: 'Ten symbols, two wide', input: '{"n":2,"k":10}' }, { label: 'Long run: 256 passwords', input: '{"n":4,"k":4}' }],
}

export default function CrackingTheSafe() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Answer built so far (reverse order)" length={step.ans.length} active={step.ans.length - 1} valueAt={i => step.ans[i]} />
    <output aria-label="Current edge">Node: "{step.node || '(empty)'}" {step.edge ? `| edge: ${step.edge}` : ''} | depth {step.depth}</output>
    <output aria-label="Coverage">Passwords marked: {step.seen} / {step.total}</output>
    <RecursiveCallTree nodes={run.tree} activeNodeId={step.activeNodeId} emptyLabel="No calls yet."
      getTitle={node => `node "${node.node || '(empty)'}"`} getSubtitle={node => node.subtitle} />
  </>} renderReasoning={() => <>
    <p>Every node has k in-edges and k out-edges, so an Eulerian cycle exists. Hierholzer's DFS emits edges after exploring beyond them, producing the cycle in reverse; appending the n-1 starting zeros closes the string so the last passwords are complete.</p>
  </>} />
}
