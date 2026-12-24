import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1646',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (JSON)',
  url: 'https://leetcode.com/problems/get-maximum-in-generated-array/',
  complexity: 'O(n) time and O(n) space: each index is computed once from smaller half indices.',
  question: "Build a generated array from a fixed rule and return its largest element.",
  approaches: [
    { name: "Direct fill", intuition: "Compute each index from its smaller half and track the maximum as you go.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Small run: n=4', input: '{"n":4}' },
    { label: 'Odd-heavy: n=10', input: '{"n":10}' },
    { label: 'Power of two: n=16', input: '{"n":16}' },
    { label: 'Only index zero: n=0', input: '{"n":0}' },
    { label: 'Both base values: n=1', input: '{"n":1}' },
    { label: 'Upper bound: n=100', input: '{"n":100}' },
  ],
}

const cell = (active, half) => ({
  minWidth: 46, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
  border: `${active ? 2 : 1}px solid ${active ? 'var(--text)' : 'var(--border)'}`,
  background: half ? 'color-mix(in srgb, var(--warning) 28%, transparent)' : active ? 'var(--surface2)' : 'transparent', color: 'var(--text)',
})

const renderVisual = ({ step }) => {
  const { values, index, half, value, best } = step.snapshot
  return <>
    <div role="img" aria-label="Generated values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {values.map((v, i) => <div key={i} data-index={i} style={cell(i === index, i === half || (index % 2 === 1 && i === half + 1))}>
        <div>{v}</div><small>{i}</small>
      </div>)}
    </div>
    {index !== null && index !== undefined && index >= 2 && <p style={{ color: 'var(--text)' }}>
      {index % 2 === 0
        ? `Even rule: nums[${index}] = nums[${half}] = ${values[half]}.`
        : `Odd rule: nums[${index}] = nums[${half}] + nums[${half + 1}] = ${values[half]} + ${values[half + 1]} = ${values[half] + values[half + 1]}.`}
    </p>}
    <p>{index === null || index === undefined ? 'Positions are filled from left to right.'
      : `Position ${index}${half !== null && half !== undefined ? `, reading half index ${half}` : ''}${value !== null && value !== undefined ? `, value ${value}` : ''}.`}</p>
    <p>Largest value so far: <strong>{best}</strong></p>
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

export default function GetMaximumInGeneratedArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Built in order:</strong> an even index copies its half, and an odd index sums the two values around its half, so every dependency is already filled.</p>
    <p><strong>Track the maximum:</strong> only the largest value written so far is needed, so no second pass is required.</p>
    <p><strong>Edge notes:</strong> zero and one are the base lengths, and the upper bound still needs only one fill pass.</p>
  </>} />
}
