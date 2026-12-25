import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2131',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Two-letter words as a JSON array',
  url: 'https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/',
  complexity: 'O(n) time with a count per word; O(n) space.',
  question: 'Choose words from a list and place them to build the longest palindrome by concatenation.',
  approaches: [
    { name: 'Pair matching with counts', intuition: 'A word xy pairs with a copy of yx; count matched pairs in a map and add one centre word if one is left over.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mirror pairs', input: '["ab","ba","cd"]' },
    { label: 'Limited mirror', input: '["ab","ab","ba"]' },
    { label: 'Repeated symmetric', input: '["bb","bb","bb","bb","bb"]' },
    { label: 'Only a center word', input: '["aa"]' },
    { label: 'Three symmetric words', input: '["aa","bb","cc"]' },
    { label: 'Unmatched words', input: '["ab","cd"]' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Input words; the word being doubled is current" length={run.input.words.length} active={run.input.words.indexOf(step.current)} valueAt={i => run.input.words[i]} roleAt={i => (run.input.words[i] === run.input.words[i].split('').reverse().join('') ? 'palindrome' : '')} />
          <RecordStateTable label="Word counts and pairing" columns={['word', 'count', 'used']} rows={step.rows} activeRow={step.rows.findIndex(r => r.word === step.current)} />
          <p>Length so far: {step.length}{step.middle ? ' · a middle word is available' : ''}</p>
        </>
      )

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

export default function Problem2131Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"A word xy pairs with a copy of yx; count matched pairs in a map and add one centre word if one is left over."}</p>}
    />
  );
}
