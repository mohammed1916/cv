import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, phases, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1410',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Text to decode',
  url: 'https://leetcode.com/problems/html-entity-parser/',
  complexity: 'O(n) time and O(n) output space: each position of the original text is examined a constant number of times.',
  question: 'Replace each supported HTML entity in a string with the character it names, and leave all other text unchanged.',
  intuition: 'Scan the original text once. At each position either a supported entity starts there, or the character is copied. Decoded output is never scanned again, so an entity made by decoding is not decoded twice.',
  approaches: [
    { name: 'Chained replace, ampersand last', intuition: 'Replace each name with its own pass over the text. The ampersand name must go last, or an encoded ampersand is decoded twice.', time: 'O(6n)', space: 'O(n)' },
    { name: 'One regular expression with alternation', intuition: 'Match any of the six names in one pass and map each match to its character.', time: 'O(n)', space: 'O(n)' },
    { name: 'Brute-force comparison at each position', intuition: 'At each position compare the text with every name one character at a time.', time: 'O(36n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mixed text', input: 'Notes: &lt;draft&gt; &amp; final' },
    { label: 'Quotes and a slash', input: 'ratio &frasl; 2 &apos;quoted&apos; &quot;ok&quot;' },
    { label: 'Encoded ampersand stays literal', input: '&amp;lt;' },
    { label: 'Unknown name and missing semicolon', input: 'cost &cent; 5 &amp' },
    { label: 'Ampersand next to an entity', input: '&&apos;&&' },
    { label: 'Lone greater-than entity', input: '&gt;' },
  ],
}

const cell = { minWidth: 22, padding: 12, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 4, color: 'var(--text)' }

// The original text, with the characters the current step reads outlined; the output is built beside it.
const renderVisual = ({ step }) => {
  const { text, span, emitted } = step.snapshot
  const [from, to] = span || [-1, -1]
  return <>
    <div aria-label="Original text" style={{ display: 'flex', gap: 2, flexWrap: 'wrap', marginBottom: 10 }}>
      {[...text].map((ch, i) => {
        const inSpan = span && i >= from && i < to
        return <span key={i} style={{ ...cell, borderWidth: inSpan ? 2 : 1, borderColor: inSpan ? 'var(--primary)' : 'var(--border)', background: inSpan ? 'color-mix(in srgb, var(--primary) 18%, var(--surface2))' : 'var(--surface)', color: 'var(--text)', fontWeight: inSpan ? 700 : 400 }}>{ch === ' ' ? ' ' : ch}{span && i === from ? <sub> l</sub> : null}{span && i === to - 1 ? <sub> r</sub> : null}</span>
      })}
    </div>
    <p style={{ color: 'var(--text)' }}>{span ? `Reading positions ${from} to ${to - 1}.` : 'Nothing read yet.'}</p>
    <p style={{ color: 'var(--text)' }}><strong>Output so far:</strong> <code>{emitted || '(empty)'}</code></p>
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

export default function AlgorithmPage() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>One pass over the original text.</strong> Supported entities are recognised only where they appear in the input.</p>
      <p><strong>No second pass.</strong> A decoded ampersand is written to the output and never examined again, so nested-looking entity text stays as written.</p>
    </>} />
}
