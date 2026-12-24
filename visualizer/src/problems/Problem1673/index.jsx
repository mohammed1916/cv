import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1673',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with values and k (JSON)',
  url: 'https://leetcode.com/problems/find-the-most-competitive-subsequence/',
  complexity: 'O(n) time and O(n) space: every value is pushed and popped at most once.',
  question: "Pick a subsequence of length k that is lexicographically smallest.",
  approaches: [
    { name: "Monotonic stack", intuition: "Pop larger values while enough elements remain to fill the subsequence.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Pops then fills', input: '{"values":[9,8,1,7],"k":2}' },
    { label: 'Whole array', input: '{"values":[6,3,8,1],"k":2}' },
    { label: 'One value', input: '{"values":[7],"k":1}' },
    { label: 'Equal values', input: '{"values":[2,2,2],"k":2}' },
    { label: 'Room check', input: '{"values":[5,4],"k":2}' },
    { label: 'Single smallest', input: '{"values":[5,3,8,3],"k":1}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { index, value, stack = [], k, popped, pushed } = step.snapshot
    return <>
      <div role="img" aria-label="Input values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {run.input.values.map((v, i) => <div key={i} style={{
          minWidth: 44, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
          border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
          opacity: i < (index ?? -1) ? 0.5 : 1,
        }}><div>{v}</div><small>{i}</small></div>)}
      </div>
      <p>Reading: {value ?? '-'}{popped !== undefined ? ` · popped ${popped}` : ''}{pushed === false ? ' · skipped' : ''}</p>
      <p aria-label="Stack">Stack ({stack.length} of {k}): [{stack.join(', ')}]</p>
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

export default function MostCompetitive() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Keep small values late:</strong> a larger value sitting on top of the stack is replaced by a smaller newcomer, as long as enough values remain to still fill k places.</p>
    <p><strong>Room check:</strong> the length test stops popping when removing another value would leave too few values to reach length k.</p>
  </>} />
}
