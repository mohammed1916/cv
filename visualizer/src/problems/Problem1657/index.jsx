import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { EDGE_EXAMPLE_LIST } from './learningSteps.js'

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

export default function CloseStrings() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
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
  }} renderReasoning={() => <>
    <p><strong>Two reversible moves:</strong> swapping positions never changes the letters or their counts. Exchanging every copy of two letters only relabels them, so the letter set is kept and the counts move between letters.</p>
    <p><strong>Two invariants:</strong> the same distinct letters must appear, and the multiset of counts must match. Matching both is enough because counts can be assigned to any letter set member.</p>
  </>} />
}
