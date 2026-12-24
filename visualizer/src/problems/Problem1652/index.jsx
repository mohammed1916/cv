import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { EDGE_EXAMPLES } from './learningSteps'

const definition = {
  number: '1652',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with code and k (JSON)',
  url: 'https://leetcode.com/problems/defuse-the-bomb/',
  complexity: 'O(n * |k|) time with O(n) output: each position sums up to |k| neighbours from the unchanged input.',
  question: "Replace each element with the sum of the next k elements, or the previous |k| elements when k is negative, wrapping around the array.",
  approaches: [
    { name: "Sum each window", intuition: "Sum the window directly for each position from the unchanged input.", time: "O(n * |k|)", space: "O(n)" },
  ],
  examples: EDGE_EXAMPLES.map(({ label, input }) => ({ label, input })),
}

const renderVisual = ({ step }) => {
  const { values, index, window, sum, output } = step.snapshot
  return <>
    <div role="img" aria-label="Circular values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {values.map((v, i) => {
        const chosen = window?.includes(i)
        return <div key={i} data-index={i} style={{
          minWidth: 52, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
          border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
          background: chosen ? 'color-mix(in srgb, var(--info) 30%, transparent)' : 'transparent', color: 'var(--text)',
        }}><div>{v}</div><small>{i}{window?.length && i === window[0] ? ' l' : ''}{window?.length && i === window[window.length - 1] ? ' r' : ''}</small></div>
      })}
    </div>
    <p>{index === null ? 'Each position reads the unchanged input.' : `Position ${index} reads ${window.length ? `indices ${window.join(', ')}` : 'nothing'}${sum !== null ? `, sum ${sum}` : ''}.`}</p>
    <p style={{ color: 'var(--text)' }}>Output so far: [{output.map(o => (o === null ? '_' : o)).join(', ')}]</p>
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

export default function DefuseTheBomb() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Read the original:</strong> every position reads only from the input values, never from already written output.</p>
    <p><strong>Circular neighbours:</strong> indices wrap around the ends, so forward and backward windows use modular positions.</p>
    <p><strong>Edge notes:</strong> a zero shift replaces every value with zero, a one-element ring has no neighbours, and a window longer than the ring wraps past the end.</p>
  </>} />
}
