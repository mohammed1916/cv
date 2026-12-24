import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EXAMPLES } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1668',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with sequence and word (JSON)',
  url: 'https://leetcode.com/problems/maximum-repeating-substring/',
  complexity: 'O(n * m) time in this simple scan, where n is the sequence length and m is the word length, with a string search per count.',
  question: "Find the largest number of times a word can be repeated back to back and still appear inside a sequence.",
  approaches: [
    { name: "Count repeats from each start", intuition: "Try each start position and keep repeating the word while it matches.", time: "O(n * m)", space: "O(1)" },
  ],
  examples: EXAMPLES.map(({ label, input }) => ({ label, input: JSON.stringify(input) })),
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { k, candidate, hit } = step.snapshot
    return <>
      <div role="img" aria-label="Sequence" style={{ fontFamily: 'monospace', fontSize: 20, letterSpacing: 2, wordBreak: 'break-all' }}>{run.input.sequence}</div>
      <p>Word: <code>{run.input.word}</code></p>
      <p>Count being tried: <strong>{k ?? '-'}</strong></p>
      <p>Candidate: <code>{candidate === null || candidate === undefined ? '-' : (candidate || '(empty)')}</code>
        {hit !== null && hit !== undefined && <> · {hit ? 'appears in the sequence' : 'does not appear'}</>}</p>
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

export default function MaximumRepeatingSubstring() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Largest first:</strong> a count larger than the sequence length divided by the word length can never fit, so counting down from that bound finds the best count first.</p>
    <p><strong>Stop early:</strong> the first count that appears is the maximum, so the search ends there.</p>
  </>} />
}
