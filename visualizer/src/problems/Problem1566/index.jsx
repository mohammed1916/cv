import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EXAMPLES } from './learningSteps'

const definition = {
  number: '1566',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr, m and k (JSON)',
  url: 'https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/',
  complexity: 'O(n) time and O(1) extra space: one pass that counts consecutive positions where a value equals the one m places later.',
  question: "Decide whether an array has a pattern of length m repeated at least k times in a row.",
  approaches: [
    { name: "Scan run of matching positions", intuition: "Count consecutive positions where a value equals the one m places later.", time: "O(n)", space: "O(1)" },
  ],
  examples: EXAMPLES,
}

const renderVisual = ({ run, step }) => {
    const { arr, m, need, index, run: matches, found } = step.snapshot
    return <>
      <div role="img" aria-label="Array with the current comparison" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {arr.map((value, i) => {
          const compared = index >= 0 && (i === index || i === index + m)
          const inMatch = index >= 0 && matches > 0 && i <= index + m && i >= index + m - (matches + m - 1)
          return <div key={i} data-position={i} style={{
            minWidth: 44, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
            border: `${compared ? 2 : 1}px solid ${compared ? '#0891b2' : 'var(--border)'}`,
            background: found && inMatch ? '#bbf7d0' : compared ? 'var(--surface2)' : 'transparent', color: 'var(--text)',
          }}><div>{value}</div><small>{i}</small>
            <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>
              {index >= 0 && matches > 0 && i === index - matches + 1 ? 'l' : ''}{index >= 0 && i === index + m ? 'r' : ''}
            </small></div>
        })}
      </div>
      <p>Matches in a row: <strong>{matches}</strong> of {need} needed (gap m = {m}). The run of matches runs from l to r (positions shifted by m).</p>
      <p>{found ? 'The repeated block has been found.' : 'The block has not been found yet.'}</p>
      <p>Pattern length {run.input.m}, repeated {run.input.k} times or more.</p>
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

export default function RepeatedPattern() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Key idea:</strong> a block of k copies of a length-m pattern is the same as a stretch of (k-1) times m consecutive positions where each value equals the one m places later.</p>
    <p><strong>One pass:</strong> keep the length of the current stretch of matches; the first time it reaches (k-1) times m, the answer is yes.</p>
  </>} />
}
