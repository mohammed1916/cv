import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1662',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with word1 and word2 as arrays of chunks (JSON)',
  url: 'https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/',
  complexity: 'O(n) time and O(1) extra space: walk both chunk lists with two cursors, or join and compare once.',
  question: "Decide whether two arrays of strings spell the same text.",
  approaches: [
    { name: "Two cursors", intuition: "Walk both arrays with two pointers, comparing one character at a time.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Same text, split differently", input: '{"word1":["mo","on"],"word2":["m","oon"]}' },
    { label: "Cuts that do not line up", input: '{"word1":["sea","hut"],"word2":["seah","ut"]}' },
    { label: "Same prefix, extra letters", input: '{"word1":["pine"],"word2":["pin","es"]}' },
    { label: "One wrong middle letter", input: '{"word1":["cat","dog"],"word2":["cot","dog"]}' },
    { label: "Single identical chunks", input: '{"word1":["red"],"word2":["red"]}' },
    { label: "Wrong first letter", input: '{"word1":["lake"],"word2":["bake"]}' },
  ],
}

const cell = { padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace', textAlign: 'center' }

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { left, right, matched, mismatch } = step.snapshot
    const { word1, word2 } = run.input
    const chunkView = (chunks, active, label) => <div>
      <strong>{label}</strong>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
        {chunks.map((chunk, ci) => <span key={ci} style={{ ...cell, display: 'inline-flex', gap: 2 }}>
          {[...chunk].map((ch, pos) => <span key={pos} style={{
            padding: '0 2px',
            background: active && active.chunk === ci && active.pos === pos ? 'color-mix(in srgb, var(--primary) 35%, var(--surface))' : 'transparent',
            color: 'var(--text)',
          }}>{ch}</span>)}
        </span>)}
      </div>
    </div>
    return <>
      {chunkView(word1, left, 'word1 (pointer l)')}
      {chunkView(word2, right, 'word2 (pointer r)')}
      <p>Matched characters: {matched}{mismatch ? ' · mismatch' : ''}</p>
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

export default function ArrayStrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Only the spelled text matters:</strong> chunk boundaries can fall anywhere, so the comparison walks characters, not chunks.</p>
    <p><strong>Two cursors:</strong> advancing one character on each side and stopping at the first difference or the first end detects equivalence in one pass.</p>
  </>} />
}
