import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1426',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'List of integers (JSON)',
  url: 'https://leetcode.com/problems/counting-elements/',
  complexity: 'O(n) expected time and O(n) space: build one set, then one lookup per occurrence.',
  question: "Count the values x for which x plus one is also in the array.",
  approaches: [
    { name: "Set lookup", intuition: "Build a set and check each value's successor.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Chain and a loose value', input: '[6,7,7,8,20,21]' },
    { label: 'Scattered values, no successors', input: '[15,3,40,8,99,0]' },
    { label: 'Repeated run', input: '[50,51,51,51]' },
    { label: 'Zero and one', input: '[0,1,2,0,1]' },
    { label: 'Dense block with a gap', input: '[21,22,23,25,26]' },
    { label: 'Thirty values in pairs', input: '[0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,14,14]' },
  ],
}

const renderVisual = ({ run, step }) => {
  const values = run.input
  const { current, present, count, value, successor, hit, counted } = step.snapshot
  const presentSet = new Set(present)
  return <>
    <div role="img" aria-label="Occurrences checked" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {values.map((v, i) => <div key={i} data-index={i} style={{
        minWidth: 48, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
        border: `${i === current ? 2 : 1}px solid ${i === current ? 'var(--text)' : 'var(--border)'}`,
        background: i === current && counted ? 'var(--primary)' : i === current ? 'var(--surface2)' : 'transparent', color: i === current && counted ? 'var(--text)' : 'var(--text)',
      }}>{v}<div><small>{i}</small></div></div>)}
    </div>
    <p>{value === undefined ? 'Set of values built from the array.' : `Checking ${value}: successor ${successor} ${hit ? 'is present' : 'is absent'}.`}</p>
    <p>Set contents: {[...presentSet].sort((a, b) => a - b).join(', ')}</p>
    <p><strong>Count: {count}</strong></p>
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

export default function CountingElements() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Lookup, not search:</strong> a set answers whether a value is present without scanning the array again.</p>
    <p><strong>Occurrences count:</strong> each element is judged on its own, so repeated values add to the total.</p>
  </>} />
}
