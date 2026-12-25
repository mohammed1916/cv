import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1930',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Lowercase string (e.g. abcaba)',
  url: 'https://leetcode.com/problems/unique-length-3-palindromic-subsequences/',
  complexity: 'O(26 n) time with a scan of the outer pair for each letter.',
  question: "Count distinct length-three palindromes that can be formed as subsequences of a string.",
  intuition: 'A palindrome of length three is x y x. For each letter x, its first and last occurrences give the widest window, and each distinct letter inside that window is one new middle.',
  approaches: [
    { name: "First and last occurrence per letter", intuition: "For each letter, count distinct letters that appear between its first and last occurrence.", time: "O(26 n)", space: "O(26)" },
  ],
  examples: [
    { label: 'Repeated outer letters', input: 'abcaba' },
    { label: 'Short', input: 'mnmonm' },
    { label: 'Single letter', input: 'a' },
    { label: 'Repeated letters', input: 'aaaa' },
    { label: 'Long run: 30 letters', input: 'hijsnmlarcvmxwhupiziludmdkhylw' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <div aria-label="String with outer pair" style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        {[...run.input.s].map((ch, i) => {
          const outer = i === step.first || i === step.last
          const inside = i > step.first && i < step.last
          return <span key={i} style={{
            width: 30, height: 36, display: 'grid', placeItems: 'center', fontFamily: 'monospace', borderRadius: 6,
            border: outer ? '2px solid var(--primary)' : '1px solid var(--border)',
            background: outer ? 'color-mix(in srgb, var(--primary) 20%, var(--surface2))' : inside && step.inside.includes(ch) ? 'color-mix(in srgb, var(--success, #16a34a) 20%, var(--surface2))' : 'var(--surface2)',
          }}>{ch}</span>
        })}
      </div>
      <p>Letter: <strong>{step.letter ?? '-'}</strong> · distinct letters between its outer pair: <strong>{step.inside.join(', ') || 'none'}</strong></p>
      <output aria-label="Total">Total so far: {step.total}</output>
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

export default function Problem1930Visualizer() {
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
