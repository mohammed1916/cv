import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1529',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Target bit string (JSON string)',
  url: 'https://leetcode.com/problems/minimum-suffix-flips/',
  complexity: 'O(n) time and O(1) extra space: one scan that compares each bit with the current state.',
  question: "Find the fewest flips that turn the bulb string into all ones on a suffix.",
  approaches: [
    { name: "Scan and count changes", intuition: "Count each position where the bit differs from the current state, which flips each time a change occurs.", time: "O(n)", space: "O(1)" },
  ],
  examples: Object.entries(edgeExamples).map(([id, bits]) => ({ label: id.replace(/^edge-/, '').replace(/-/g, ' '), input: JSON.stringify(bits) })),
}

const renderVisual = ({ step }) => {
    const { target, index, state, flips } = step.snapshot
    return <>
      <div role="img" aria-label="Target bits" style={{ display: 'flex', gap: 6 }}>
        {target.split('').map((bit, i) => <div key={i} style={{ width: 40, textAlign: 'center', fontFamily: 'monospace', padding: 6, boxSizing: 'border-box', border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`, background: i < (index ?? -1) ? 'var(--surface2)' : 'transparent' }}>
          <div>{bit}</div><small>{i}</small>
        </div>)}
      </div>
      <p>Current state of the string at this position: <strong>{state}</strong></p>
      <p>Flips placed: <strong>{flips}</strong></p>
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

export default function MinSuffixFlips() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Track one value:</strong> after some flips, the value at the current position is known. Only a change from that value needs a new flip.</p>
    <p><strong>Why it is minimal:</strong> every change between neighbouring target bits (starting from 0) forces a flip boundary there, and each flip creates at most one boundary.</p>
  </>} />
}
