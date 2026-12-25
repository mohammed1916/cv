import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1960',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Lowercase string (e.g. xyzyxq)',
  url: 'https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/',
  complexity: 'O(n²) time in the worst case from expanding every centre, with O(n) arrays. The visualization caps the string at 14 letters.',
  question: "Find the maximum product of the lengths of two non-overlapping palindromic substrings of a string.",
  approaches: [
    { name: "Manacher and prefix or suffix best", intuition: "Find the longest palindrome at each position with Manacher's algorithm, then combine the best prefix and suffix palindromes.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Nested palindrome', input: 'xyzyxq' },
    { label: 'Even palindrome', input: 'abba' },
    { label: 'Two letters', input: 'ab' },
    { label: 'Repeated letters', input: 'aaaa' },
    { label: 'Longest at an endpoint', input: 'aabaa' },
    { label: 'Long run: 14 letters', input: 'rwfwjchmlihkjg' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <div aria-label="String with expansion pointers" style={{ display: 'flex', gap: 3 }}>
        {[...run.input.s].map((ch, i) => {
          const inside = step.l >= 0 && i >= step.l && i <= step.r
          const isL = i === step.l, isR = i === step.r
          return <div key={i} style={{ width: 30, textAlign: 'center' }}>
            <div style={{ fontSize: '.7rem', height: 14, color: 'var(--primary)' }}>{isL && isR ? 'l·r' : isL ? 'l' : isR ? 'r' : ''}</div>
            <span style={{ display: 'block', padding: '4px 0', fontFamily: 'monospace', borderRadius: 6, border: isL || isR ? '2px solid var(--primary)' : '1px solid var(--border)', background: inside ? 'color-mix(in srgb, var(--primary) 18%, var(--surface2))' : 'var(--surface2)' }}>{ch}</span>
          </div>
        })}
      </div>
      <p>Pointers l and r expand from a centre while the outer letters match. The shaded span is the palindrome being recorded.</p>
      {step.split !== null && <output aria-label="Split product">Product at split {step.split}: {step.product}</output>}
      {step.ans !== undefined && <output aria-label="Best product"> Best so far: {step.ans}</output>}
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

export default function Problem1960Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
