import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1498',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and target (JSON)',
  url: 'https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/',
  complexity: 'O(n log n) time for the sort, then O(n) two-pointer time, with O(n) space for powers of two.',
  question: "Count the nonempty subsequences whose smallest and largest values add up to at most the target.",
  approaches: [
    { name: 'Brute force over subsets', intuition: 'Check every nonempty subset of the values.', time: 'O(2^n × n)', space: 'O(n)' },
    { name: 'Every pair of ends', intuition: 'Sort, then test each pair of positions as the smallest and largest and add a power of two.', time: 'O(n^2)', space: 'O(n)' },
    { name: 'Sort and two pointers', intuition: 'Sort, then for each smallest value count the valid largest values with precomputed powers of two.', time: 'O(n log n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Worked example', input: '{"nums":[4,1,6,3],"target":7}' },
    { label: 'Repeated values', input: '{"nums":[3,3,3,3],"target":6}' },
    { label: 'Spread with one cut subset', input: '{"nums":[1,100],"target":101}' },
    { label: 'Nothing fits', input: '{"nums":[50,60],"target":10}' },
    { label: 'Single value', input: '{"nums":[5],"target":10}' },
    { label: 'Largest input', input: '{"nums":[1,1,1,1,1,1,1,1,1,1,1,1],"target":2}' },
  ],
}

const ACCEPTED = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const REJECTED = 'color-mix(in srgb, var(--warning) 35%, var(--surface2))'

const renderVisual = ({ step }) => {
      const { sorted, left, right, add, total, sum } = step.snapshot
      const closed = left > right
      return <>
        <section aria-label="Sorted values with pointers">
          <h3>Sorted values: l and r move toward each other</h3>
          <div role="img" aria-label="Sorted values with pointers" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {sorted.map((value, i) => {
              const inWindow = !closed && i >= left && i <= right
              return <div key={i} data-index={i} style={{
                minWidth: 52, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)',
                border: `${i === left || i === right ? 2 : 1}px solid ${i === left || i === right ? 'var(--text)' : 'var(--border)'}`,
                background: sum === null ? 'transparent' : inWindow ? (add === null ? REJECTED : ACCEPTED) : 'var(--surface)',
                opacity: inWindow || sum === null ? 1 : 0.55,
              }}>
                <div>{value}</div>
                <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>
                  {!closed && i === left ? 'l' : ''}{!closed && i === right ? 'r' : ''}
                </small>
              </div>
            })}
          </div>
        </section>
        <p>{sum === null ? 'Pointers are set at the two ends.' : closed ? 'The pointers have crossed, so every left index has been considered.' : `l + r ends sum to ${sum}, compared with target.`}</p>
        <p>{add === null ? `Running total: ${total}` : `Counted 2^${right - left} = ${add} subsequences that include l and r. Running total: ${total}`}</p>
      </>
    }
const renderReasoning = () => <>
      <p><strong>Fix the minimum:</strong> after sorting, the smallest chosen value is the left end. If the ends sum to at most the target, every subset of the values in between (with the right end allowed) is valid.</p>
      <p><strong>Why powers of two:</strong> the count between two positions is 2 to the power of their distance, so the sum is built without enumerating subsets.</p>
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

export default function SubsequenceSumCondition() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
