import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1985',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Decimal strings and k (JSON)',
  url: 'https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/',
  complexity: 'O(n log n) comparisons; each comparison takes O(length) characters.',
  question: "Return the k-th largest number in an array of strings, comparing by length and then by value.",
  intuition: "Sort the strings by length and then by characters, so the order matches numeric order. The k-th largest then sits k places from the end.",
  approaches: [
    { name: "Min-heap of size k", intuition: "Keep the k largest values in a min-heap; its top is the answer.", time: "O(n log k)", space: "O(k)" },
    { name: "Sort", intuition: "Sort by length then lexicographically and read from the end.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Third largest', input: '{"nums":["8","25","4","25"],"k":3}' },
    { label: 'Length beats digits', input: '{"nums":["99","100","7"],"k":2}' },
    { label: 'Duplicates count', input: '{"nums":["5","5","4"],"k":2}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { ordered, k, position } = step.snapshot
    return <>
      <ol aria-label="Ascending order" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0 }}>
        {ordered.map((value, i) => <li key={i} style={{
          fontFamily: 'monospace', padding: '4px 8px', color: 'var(--text)',
          border: `${i === position ? 2 : 1}px solid ${i === position ? 'var(--primary)' : 'var(--border)'}`,
          background: i > position && position >= 0 ? 'var(--surface2)' : 'transparent',
        }}>{value}</li>)}
      </ol>
      <p>Counting down {k} places from the largest end lands on position <strong>{position >= 0 ? position : '-'}</strong>. Shaded values are the larger ones counted before the answer.</p>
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

export default function FindKthLargestInteger() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <p>Numbers without leading zeros compare by length first and then character by character, which gives their numeric order.</p>} />
}

