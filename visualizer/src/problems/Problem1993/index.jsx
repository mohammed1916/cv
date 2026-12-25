import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1993',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Parent array and operations (JSON)',
  url: 'https://leetcode.com/problems/operations-on-tree/',
  complexity: 'O(n) per operation for the ancestor and descendant walks in this visual.',
  question: "Support locking and unlocking nodes of a tree and check whether an operation is allowed given the locked ancestors.",
  intuition: 'A lock touches one node. An upgrade is the only operation that reads the descendants, and it writes only after every check has passed.',
  approaches: [
    { name: "Ancestor walk", intuition: "Walk up the ancestors to check locks; lock and unlock only when the rules allow.", time: "O(n) per call", space: "O(n)" },
  ],
  examples: [
    { label: 'Lock and upgrade', input: '{"parent":[-1,0,0,2,2,3],"operations":[["lock",3,4],["upgrade",2,5],["unlock",3,4],["upgrade",0,1]]}' },
    { label: 'Chain', input: '{"parent":[-1,0,1],"operations":[["lock",2,5],["upgrade",1,6]]}' },
  ],
}

function renderNode(v, children, owner, key) {
  return <li key={key} style={{ color: 'var(--text)' }}>
    <span style={{ fontFamily: 'monospace' }}>node {v}</span>
    {owner[v] !== null && <span style={{ marginLeft: 8, border: '1px solid var(--primary)', borderRadius: 4, padding: '0 6px' }}>locked by {owner[v]}</span>}
    {children[v].length > 0 && <ul style={{ listStyle: 'none', paddingLeft: 20, margin: 0 }}>
      {children[v].map(c => renderNode(c, children, owner, c))}
    </ul>}
  </li>
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
      const { parent, owner, index, ok, results, operations } = step.snapshot
      const children = parent.map(() => [])
      parent.forEach((p, i) => { if (p !== -1) children[p].push(i) })
      return <>
        <ul aria-label="Tree with lock owners" style={{ listStyle: 'none', paddingLeft: 0 }}>
          {renderNode(0, children, owner, 0)}
        </ul>
        {index >= 0 && <p>Operation {index + 1} <strong>{operations[index].join(' ')}</strong>: {ok ? 'accepted' : 'rejected'}.</p>}
        <p>Results so far: <strong>{results.length ? results.map(r => (r ? 'true' : 'false')).join(', ') : 'none'}</strong></p>
      </>
    }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function OperationsOnTree() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <p>A lock is local to one node. An upgrade is the only operation that touches descendants: it needs a locked descendant and no locked ancestor, then it releases those descendants and locks the node.</p>} />
}
