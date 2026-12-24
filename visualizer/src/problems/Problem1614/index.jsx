import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { EXAMPLES } from './learningSteps.js'

const definition = {
  number: '1614',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Expression text',
  url: 'https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/',
  complexity: 'O(n) time and O(1) space: one scan with a single depth counter.',
  question: "Find the maximum nesting depth of a parentheses string.",
  approaches: [
    { name: "Depth counter", intuition: "Add one at each open bracket and subtract at each close bracket, tracking the peak.", time: "O(n)", space: "O(1)" },
  ],
  examples: EXAMPLES,
}

const renderVisual = ({ step }) => {
  const { expr, index, depth, best } = step.snapshot
  return <>
    <div role="img" aria-label="Expression characters" style={{ display: 'flex', gap: 3, flexWrap: 'wrap', fontFamily: 'monospace' }}>
      {[...expr].map((ch, i) => <span key={i} style={{
        padding: '4px 6px', color: 'var(--text)', border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
        background: i === index ? 'var(--surface2)' : 'transparent',
      }}>{ch}</span>)}
    </div>
    <p style={{ color: 'var(--text)' }}>Current depth: <strong>{depth}</strong> · Best depth so far: <strong>{best}</strong></p>
    <div aria-label="Depth bar" style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 90 }}>
      {Array.from({ length: best }, (_, k) => <div key={k} style={{
        width: 28, height: (k + 1) * 24, background: k < depth ? 'color-mix(in srgb, var(--success) 35%, transparent)' : 'var(--surface2)', border: '1px solid var(--border)',
      }} />)}
    </div>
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

export default function NestingDepth() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Depth is a running count:</strong> an opening parenthesis adds one level and a closing parenthesis removes one.</p>
    <p><strong>Record the peak:</strong> only the largest value reached while scanning matters, so every opening updates the best value.</p>
    <p><strong>Edge notes:</strong> with no parentheses the depth is zero, sibling groups do not add together, and an empty pair still counts as one level.</p>
  </>} />
}
