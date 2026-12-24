import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EDGE_EXAMPLE_LIST } from './learningSteps.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1657',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with word1 and word2 (JSON)',
  url: 'https://leetcode.com/problems/determine-if-two-strings-are-close/',
  complexity: 'O(n + k log k) time, where n is the word length and k is at most 26 distinct letters; the tallies need O(1) extra space.',
  question: "Decide whether two strings can be made equal using only swaps of letters and swaps of counts.",
  intuition: 'Both moves keep the set of distinct letters and the multiset of counts. Once the letter sets match, the letters can be relabelled freely, so only the sorted counts need comparing.',
  approaches: [
    { name: "Compare letter sets and count multisets", intuition: "Check that both strings use the same letters and the same sorted list of counts.", time: "O(n + k log k)", space: "O(1)" },
  ],
  examples: EDGE_EXAMPLE_LIST.map(({ label, word1, word2 }) => ({ label, input: JSON.stringify({ word1, word2 }) })),
}

const cell = { padding: '4px 10px', border: '1px solid var(--border)', textAlign: 'center', fontFamily: 'monospace' }

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { table, sameLetters, sameFreq, freq1, freq2 } = step.snapshot
    const verdict = sameLetters === null ? 'Not decided yet'
      : sameLetters === false ? 'Letter sets differ'
      : sameFreq === null ? 'Letter sets match'
      : sameFreq ? 'Sorted counts match' : 'Sorted counts differ'
    return <>
      <p><strong>{run.result === null ? '' : run.result ? 'Result: close' : 'Result: not close'}</strong> · {verdict}</p>
      {table ? <table aria-label="Letter tallies" style={{ borderCollapse: 'collapse' }}>
        <thead><tr><th style={cell}>Letter</th><th style={cell}>word1</th><th style={cell}>word2</th></tr></thead>
        <tbody>{table.map(row => <tr key={row.letter}>
          <td style={cell}>{row.letter}</td><td style={cell}>{row.in1}</td><td style={cell}>{row.in2}</td>
        </tr>)}</tbody>
      </table> : <p>Tallies appear after the first pass.</p>}
      {freq1 && <p style={{ fontFamily: 'monospace' }}>Sorted counts: [{freq1.join(', ')}] and [{freq2.join(', ')}]</p>}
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

export default function CloseStrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Two reversible moves:</strong> swapping positions never changes the letters or their counts. Exchanging every copy of two letters only relabels them, so the letter set is kept and the counts move between letters.</p>
    <p><strong>Two invariants:</strong> the same distinct letters must appear, and the multiset of counts must match. Matching both is enough because counts can be assigned to any letter set member.</p>
  </>} />
}
