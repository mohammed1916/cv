import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1658',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and x (JSON)',
  url: 'https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/',
  complexity: 'O(n) time and O(1) extra space: a sliding window finds the longest middle block whose sum is total minus x.',
  question: 'Remove values from the two ends so that the removed sum is exactly x, using the fewest removals.',
  approaches: [
    { name: 'Longest middle window', intuition: 'Find the longest subarray whose sum equals the total minus x, using a sliding window.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Ends and middle', input: '{"nums":[4,7,1,2,6],"x":9}' },
    { label: 'Equal values', input: '{"nums":[5,5,5,5],"x":10}' },
    { label: 'Too large', input: '{"nums":[9,2,3],"x":30}' },
    { label: 'Single value', input: '{"nums":[7],"x":7}' },
    { label: 'No matching block', input: '{"nums":[2,6,2,6],"x":5}' },
    { label: 'Remove everything', input: '{"nums":[1,2,3,4,5],"x":15}' },
  ],
}

const cell = { width: 34, height: 34, boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)' }

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const { nums } = run.input
      const { left, right, window, target, best } = step.snapshot
      const inBlock = i => left !== null && right !== null && i >= left && i <= right && left <= right
      return <>
        <div role="img" aria-label="Array with the middle block highlighted" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {nums.map((value, i) => <div key={i} data-index={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
            <small style={{ minHeight: 16, color: 'var(--text)', fontWeight: 700 }}>{left === i && right === i ? 'l r' : left === i ? 'l' : right === i ? 'r' : ''}</small>
            <div style={{ ...cell, padding: '4px 6px', color: 'var(--text)',
              background: inBlock(i) ? 'color-mix(in srgb, var(--success) 30%, transparent)' : 'transparent',
              outline: left === i || right === i ? '2px solid var(--primary)' : 'none' }}><div>{value}</div><small>{i}</small></div>
          </div>)}
        </div>
        <p style={{ color: 'var(--text)' }}>Green is the block between l and r. Target block sum: {target} · current block sum: {window} · longest matching block: {best}</p>
        <p>{run.result === -1 ? 'No block matches, so the answer is -1.' : `Answer: ${run.result}`}</p>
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

export default function MinimumOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Complement view:</strong> removing a prefix and a suffix leaves one contiguous middle block. Keeping the longest such block minimises removals.</p>
      <p><strong>Sliding window:</strong> every value is positive, so growing the block increases its sum and shrinking from the left decreases it. One pass with two pointers finds the longest block.</p>
    </>} />
}
