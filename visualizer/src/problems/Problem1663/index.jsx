import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1663',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and k (JSON)',
  url: 'https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/',
  complexity: 'O(n) time and O(n) space: one backward pass places the largest letter each position can take.',
  question: "Build the lexicographically smallest string of a given length whose letter values sum to a target.",
  intuition: 'Reserve one unit for every earlier position, then give the current position as much as the cap of 26 allows. Filling from the back keeps the early letters small.',
  approaches: [
    { name: "Fill from the back", intuition: "Place the largest letter that still leaves room for the rest, scanning from the end.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Smallest budget', input: '{"n":4,"k":4}' },
    { label: 'Largest budget', input: '{"n":3,"k":78}' },
    { label: 'Single position', input: '{"n":1,"k":14}' },
    { label: 'Just above minimum', input: '{"n":5,"k":6}' },
    { label: 'Cap at 26', input: '{"n":3,"k":60}' },
    { label: 'Mixed letters', input: '{"n":6,"k":50}' },
  ],
}

const cell = { width: 40, height: 44, boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', display: 'grid', alignContent: 'center' }

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { chars, budget, position, value } = step.snapshot
    return <>
      <div role="img" aria-label="Positions and letters" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {chars.map((ch, i) => <div key={i} style={{
          ...cell,
          outline: position === i ? '2px solid var(--primary)' : 'none',
          background: ch === '?' ? 'transparent' : 'var(--surface2)', color: 'var(--text)',
        }}><span style={{ fontSize: '1.2rem' }}>{ch}</span><small>{i}</small></div>)}
      </div>
      <p>{value !== null ? `Value ${value} placed at position ${position}.` : 'Filled positions show their letters; ? means not yet placed.'}</p>
      <p>Budget left: {budget} · answer: <code>{run.result}</code></p>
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

export default function SmallestString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Work from the end:</strong> a late position can absorb the largest value because earlier positions only need one unit each. Pushing value toward the end leaves the earliest letters as small as possible.</p>
    <p><strong>Feasibility:</strong> the remaining budget is always at least the number of earlier positions and at most 26 for each remaining position, so every step stays valid.</p>
  </>} />
}
