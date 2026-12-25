import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, phases, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String of a, b and c (JSON object with s)',
  complexity: 'O(n) time and O(1) space. The window of latest positions only tracks three letters.',
  question: "Count substrings that contain at least one of each of the letters a, b and c.",
  approaches: [
    { name: "Latest positions", intuition: "Track the last seen index of each letter and count valid starts from the minimum of the three.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Sample', input: '{"s":"abcabc"}' },
    { label: 'Repeated a', input: '{"s":"aaacb"}' },
    { label: 'Missing b', input: '{"s":"abab"}' },
    { label: "Single letter", input: "{\"s\":\"a\"}" },
    { label: "Equal counts", input: "{\"s\":\"aabbcc\"}" },
    { label: "Thirty of one letter", input: "{\"s\":\"cccccccccccccccccccccccccccccc\"}" },
    { label: "Long run: thirty random letters", input: "{\"s\":\"abbbaacacccbabcbacbcbcbcccaccb\"}" },
  ],
}

export default function SubstringsWithAllThreeLetters() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />}
    renderVisual={({ step }) => {
      const { s, index, last, total, added } = step.snapshot
      const earliest = Math.min(last.a, last.b, last.c)
      return <>
        <IndexedSequence label="String" length={s.length} valueAt={i => s[i]} active={index}
          roleAt={i => {
            if (i === index) return 'r'
            if (earliest >= 0 && i <= earliest) return 'window'
            return ''
          }} />
        <RecordStateTable label="Latest position of each letter" columns={['letter', 'latest index']}
          rows={['a', 'b', 'c'].map(ch => ({ letter: ch, 'latest index': last[ch] < 0 ? 'not seen' : last[ch] }))} />
        <p>Earliest latest position: {earliest < 0 ? 'not every letter seen yet' : earliest}. Starts 0 to {earliest} are valid for end {index}.</p>
        <p>Running total: <strong>{total}</strong>{added ? ` (+${added} for this end position)` : ''}</p>
      </>
    }}
    renderReasoning={({ step }) => <p>{step.message}</p>} />
}
