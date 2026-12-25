import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2108',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Words as a JSON array (e.g. ["abc","aba"])',
  url: 'https://leetcode.com/problems/find-first-palindromic-string-in-the-array/',
  complexity: 'O(total length) time in the worst case and O(1) extra space per word.',
  question: "Return the first word in a list that reads the same forwards and backwards, or an empty string if none does.",
  approaches: [
    { name: "Two-pointer palindrome check", intuition: "Test each word from the front with pointers that close in from both ends and stop at the first palindrome.", time: "O(total length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Single letter', input: '["q"]' },
    { label: 'Even length', input: '["ab","abba","c"]' },
    { label: 'Odd center', input: '["abcba"]' },
    { label: 'Late mismatch', input: '["abcda","xyx"]' },
    { label: 'None', input: '["ab","cd"]' },
    { label: 'Repeated words', input: '["aa","aa"]' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          {step.word !== null && step.word !== undefined && (
            <IndexedSequence label={`Letters of "${step.word}"`} length={step.word.length} valueAt={i => step.word[i]} active={step.l} roleAt={i => (i === step.l ? 'l' : i === step.r ? 'r' : '')} />
          )}
          <RecordStateTable label="Words checked" columns={['word', 'verdict']} rows={step.checked} />
          <p>{run.input.words.length} words in the array.</p>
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

export default function Problem2108Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Test each word from the front with pointers that close in from both ends and stop at the first palindrome."}</p>}
    />
  );
}
