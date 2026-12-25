import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1464',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Values as a JSON array',
  url: 'https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/',
  complexity: 'O(n) time and O(1) extra space: one pass keeps the two largest values.',
  question: 'Find the largest value of (a - 1) times (b - 1) over two different positions in an array.',
  intuition: 'Each reduced factor grows with its value, so the best pair is always the two largest values. One pass can track them without sorting.',
  approaches: [
    { name: 'Try every pair', intuition: 'Compare every pair of different positions and keep the best product.', time: 'O(n^2)', space: 'O(1)' },
    { name: 'Sort, then take two', intuition: 'Sort a copy in descending order and multiply the reduced first two values.', time: 'O(n log n)', space: 'O(n)' },
    { name: 'Track the two largest', intuition: 'One scan keeps the largest and runner-up values, then forms the product.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Mixed values', input: '[6,2,8,3,8]' },
    { label: 'Two numbers', input: '[6,2]' },
    { label: 'Repeated maximum', input: '[5,5,5]' },
    { label: 'Ones only', input: '[1,1,1]' },
    { label: 'Near the limit', input: '[1000,999,1]' },
    { label: 'Twenty-four values', input: '[17,3,88,41,9,62,5,70,12,96,33,21,58,7,44,80,26,1,39,64,15,92,50,28]' },
  ],
}

const renderVisual = ({ run, step }) => {
    const { nums } = run.input
    const s = step.snapshot
    return <>
      <div role="img" aria-label="Input values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {nums.map((v, i) => <div key={i} style={{
          minWidth: 44, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
          border: `${i === s.index ? 2 : 1}px solid ${i === s.index ? 'var(--text)' : 'var(--border)'}`,
          background: i === s.largestAt ? '#bbf7d0' : i === s.runnerAt ? '#fde68a' : 'transparent', color: '#1c1917',
        }}><div>{v}</div><small>{i}</small></div>)}
      </div>
      <table aria-label="Two largest values" style={{ fontFamily: 'monospace', borderCollapse: 'collapse', marginTop: 12 }}>
        <tbody>
          <tr><th>largest</th><td>{s.largest}</td></tr>
          <tr><th>runner-up</th><td>{s.runner}</td></tr>
        </tbody>
      </table>
    </>
  }
const renderReasoning = ({ step }) => <>
    <p><strong>{step.message}</strong></p>
    <p><strong>Two values only:</strong> the best product uses the two largest values, so no sorting is needed.</p>
    <p><strong>Ties:</strong> equal values at different positions can both be the top two, which the runner-up slot handles.</p>
  </>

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

export default function MaximumProductOfTwoElements() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
