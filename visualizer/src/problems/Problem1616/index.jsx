import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1616',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a and b, two equal-length lowercase strings (JSON)',
  url: 'https://leetcode.com/problems/split-two-strings-to-make-palindrome/',
  complexity: 'O(n) time and O(1) extra space per direction: two pointers move inward once, and the middle check scans at most n characters.',
  intuition: 'Match mirrored characters from the outside inward. Once they disagree, the untouched middle must be a palindrome inside one of the original strings.',
  question: "Given two equal-length strings, decide whether cutting each one at a point and swapping the pieces can produce a palindrome.",
  approaches: [
    { name: "Match from both ends", intuition: "Compare mirrored characters inward; the leftover middle must already be a palindrome.", time: "O(n)", space: "O(1)" },
    { name: "Try every cut", intuition: "Test each split point and check the combined string directly.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mirror pair', input: '{"a":"abxcd","b":"dcyba"}' },
    { label: 'No split', input: '{"a":"ab","b":"cd"}' },
    { label: 'One letter', input: '{"a":"q","b":"z"}' },
    { label: "Single equal letters", input: "{\"a\":\"m\",\"b\":\"m\"}" },
    { label: "Identical strings", input: "{\"a\":\"abab\",\"b\":\"abab\"}" },
    { label: "Twenty-four letters, reversed", input: "{\"a\":\"abcdefghijklmnopqrstuvwx\",\"b\":\"xwvutsrqponmlkjihgfedcba\"}" },
    { label: "Long run: 24 letters", input: "{\"a\":\"adgtgcihxgiigssphbbtewwg\",\"b\":\"xtskjozzzvdatteojbakdaqm\"}" },
  ],
}

function Row({ name, text, i, j, segment }) {
  return <div role="img" aria-label={`String ${name}`} style={{ display: 'flex', gap: 4, alignItems: 'center', marginBottom: 6 }}>
    <strong style={{ width: 18, fontFamily: 'monospace', color: 'var(--text)' }}>{name}</strong>
    {[...text].map((letter, index) => {
      const inSegment = segment && segment.owner === name && index >= segment.from && index <= segment.to
      const pointer = index === i || index === j
      return <div key={index} data-index={index} style={{
        minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', boxSizing: 'border-box',
        border: `${pointer ? 2 : 1}px solid ${pointer ? 'var(--text)' : 'var(--border)'}`,
        background: inSegment ? (segment.isPalindrome ? 'color-mix(in srgb, var(--success) 30%, transparent)' : 'color-mix(in srgb, var(--error) 25%, transparent)') : 'transparent', color: 'var(--text)',
      }}>{letter}<small style={{ display: 'block', color: 'var(--text-muted)' }}>{index === i ? 'l' : index === j ? 'r' : index}</small></div>
    })}
  </div>
}

const renderVisual = ({ run, step }) => {
  const { x, y, i, j, segment, pass } = step.snapshot
  const a = run.input.a, b = run.input.b
  const xName = x === a ? 'a' : 'b'
  const yName = xName === 'a' ? 'b' : 'a'
  return <>
    <Row name={xName} text={x ?? a} i={i} j={j} segment={segment} />
    <Row name={yName} text={y ?? b} i={i} j={j} segment={segment} />
    <p style={{ color: 'var(--text)' }}>{pass ? `${pass}: pointers l and r at ${i} and ${j}.` : 'Both strings are shown in full before any split is tried.'}</p>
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

export default function SplitPalindromeVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Two pointers from the outside:</strong> a palindrome built from a prefix of one string and a suffix of the other has matching characters at mirrored positions, so matching from both ends first is forced.</p>
    <p><strong>Only the middle is free:</strong> once the ends meet or disagree, the leftover middle must be a palindrome on its own, which is checked with a single scan.</p>
    <p><strong>Edge notes:</strong> a single character on each side always works, and a string that is already a palindrome keeps its mirror match.</p>
  </>} />
}
