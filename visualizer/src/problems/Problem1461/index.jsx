import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1461',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and k (JSON)',
  url: 'https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/',
  complexity: 'O(n * k) time for a string of length n: each window is built and inserted into a set once.',
  question: 'Check whether every binary string of length k appears as a substring of a given binary string.',
  intuition: 'There are exactly 2 to the power k codes, so that number is the target. Visiting every window covers every substring of length k, and a set counts the distinct codes until the target is reached.',
  approaches: [
    { name: 'Sliding window into a set', intuition: 'Collect every length-k window in a set and compare its size with 2 to the power k.', time: 'O(n * k)', space: 'O(n * k) for the window set' },
  ],
  examples: [
    { label: 'Mixed bits, all four codes', input: '{"s":"1101001","k":2}' },
    { label: 'Same length, 00 missing', input: '{"s":"1101011","k":2}' },
    { label: 'Single bit, both present', input: '{"s":"10","k":1}' },
    { label: 'Single bit, only one value', input: '{"s":"0","k":1}' },
    { label: 'k 12 with too few windows', input: '{"s":"000000000000","k":12}' },
  ],
}

const chip = { minWidth: 30, padding: '3px 5px', textAlign: 'center', fontFamily: 'monospace', fontSize: 12, border: '1px solid var(--border)', borderRadius: 5, color: 'var(--text)' }

// Every code of length k as a cell; a cell fills in once that code has been seen in a window.
function CodeGrid({ k, seen, current }) {
  const total = 2 ** k
  if (total > 64) return <p style={{ color: 'var(--text)' }}>{seen.length} of {total} codes seen.</p>
  const codes = Array.from({ length: total }, (_, n) => n.toString(2).padStart(k, '0'))
  return <div role="img" aria-label={`Codes seen: ${seen.length} of ${total}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 }}>
    {codes.map(code => <span key={code} style={{
      ...chip, borderWidth: code === current ? 2 : 1, borderColor: code === current ? 'var(--primary)' : 'var(--border)',
      background: seen.includes(code) ? 'var(--primary)' : 'transparent', color: seen.includes(code) ? '#fff' : 'var(--text)',
    }}>{code}</span>)}
  </div>
}

const renderVisual = ({ step }) => {
      const { s, k, needed, windows, start, seen, window: code } = step.snapshot
      const hasWindow = start !== null && start !== undefined
      const roleAt = i => {
        const parts = []
        if (hasWindow && i === start) parts.push('l')
        if (hasWindow && i === start + k - 1) parts.push('r')
        return parts.join(' ')
      }
      return <>
        <IndexedSequence label={`String s, with the length-${k} window from l to r`} length={s.length} active={hasWindow ? start + k - 1 : -1}
          valueAt={i => s[i]} roleAt={roleAt} />
        <CodeGrid k={k} seen={seen} current={code ?? null} />
        <p style={{ color: 'var(--text)' }}>{hasWindow ? `Window at ${start}: "${code}". ` : ''}Codes needed: {needed}. Windows in the string: {windows}.</p>
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>Every window is a candidate:</strong> the string has one window per start position, and a code is present when some window equals it.</p>
      <p>{step.message}</p>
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

export default function BinaryCodesAllPresent() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
