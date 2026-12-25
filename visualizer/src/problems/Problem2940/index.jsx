import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read the query.' },
    { id: 'query', label: 'Query', description: 'Put Alice on the left building and Bob on the right.' },
    { id: 'direct', label: 'Direct', description: 'One of them can jump straight to the other.' },
    { id: 'scan', label: 'Scan', description: 'Look right of Bob for the first building taller than the threshold.' },
    { id: 'found', label: 'Answer', description: 'Record the building found, or -1.' },
    { id: 'done', label: 'Result', description: 'Every query is answered.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"heights": [6,4,8,5,2,7], "queries": [[0,1],[2,4]]}',
  url: 'https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/',
  complexity: 'O(n) scan per query in this visualization. The full problem uses offline sorting with a Fenwick tree for O((n + q) log n).',
  question: "For each query pair of buildings, find the leftmost building to the right of both that is taller than both.",
  approaches: [
    { name: "Scan right per query", intuition: "For each query, scan rightward from the later index until a taller building is found.", time: "O(n\u00b7q)", space: "O(1)" },
    { name: "Sparse table with binary search", intuition: "Precompute range maxima and binary search for the first taller building to the right.", time: "O((n + q) log n)", space: "O(n log n)" },
  ],
  examples: [
    { label: 'Scan right of Bob', input: '{"heights":[3,7,2,5,9,4],"queries":[[0,2],[2,5],[4,3],[1,1]]}' },
    { label: 'Mixed queries', input: '{"heights":[4,9,1,6,2,8],"queries":[[2,0],[1,4],[3,5]]}' },
    { label: 'One building', input: '{"heights":[5],"queries":[[0,0]]}' },
    { label: 'Equal heights both ways', input: '{"heights":[3,3,3],"queries":[[0,2],[2,0]]}' },
    { label: 'Tall towers at both ends', input: '{"heights":[20,1,20,1,20,1,20,1,20,1],"queries":[[0,9],[9,0]]}' },
    { label: 'Long run: 10 buildings', input: '{"heights":[9,11,9,15,20,5,16,10,16,18],"queries":[[7,8],[3,2],[6,6],[9,6],[3,2],[9,7]]}' },
  ],
}

// Bars for every building; l is the left building of the query (the shorter reach), r is Bob's building, and the scan pointer walks right.
function Skyline({ run, step }) {
  const h = run.input.heights
  const max = Math.max(...h)
  return <figure aria-label="Buildings" style={{ margin: '0 0 12px' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 150, borderBottom: '1px solid var(--text)' }}>
      {h.map((v, k) => {
        const tag = [k === step.l ? 'l' : '', k === step.r ? 'r' : '', k === step.scan ? 'scan' : ''].filter(Boolean).join(' ')
        return <div key={k} style={{ flex: 1, textAlign: 'center', color: 'var(--text)' }}>
          <div style={{ height: `${(v / max) * 120}px`, background: k === step.scan ? 'var(--primary)' : 'var(--surface2)', border: step.need !== null && v > step.need ? '2px solid var(--primary)' : 'none', borderRadius: '4px 4px 0 0' }} />
          <small>{`[${k}] ${v}`}</small>
          <div><strong>{tag}</strong></div>
        </div>
      })}
    </div>
    {step.need !== null && <figcaption style={{ color: 'var(--text)' }}>{`Threshold ${step.need}: buildings outlined are taller than it.`}</figcaption>}
  </figure>
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <Skyline run={run} step={step} />
    <output aria-label="Answers so far">{`Query ${step.query >= 0 ? step.query : '-'}; answers [${step.answers.join(', ')}]`}</output>
    <p role="status" style={{ color: 'var(--text)' }}>{step.message}</p>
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

export default function FindBuildingAliceBob() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>If Bob's building is taller than Alice's, Alice can jump straight to it. Otherwise both need a building taller than Alice's height, to the right of Bob, and the first such building is the answer.</p>
  </>} />
}
