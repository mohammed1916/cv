import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import WordListView from './WordListView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2185',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with words and pref, e.g. {"words":["bake","bat"],"pref":"ba"}',
  url: 'https://leetcode.com/problems/counting-words-with-a-given-prefix/',
  complexity: 'O(n * m) time, where m is the prefix length, and O(1) extra space. The visualization caps words at 10 and length at 12.',
  question: "Count the words that start with a given prefix.",
  approaches: [
    { name: "Prefix check", intuition: "Test each word's beginning against the prefix.", time: "O(total length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Prefix longer than a word', input: '{"words":["ab","abc"],"pref":"abc"}' },
    { label: 'Fragment inside a word', input: '{"words":["xcat","cat","catalog"],"pref":"cat"}' },
    { label: 'Duplicate words count twice', input: '{"words":["ab","ab","ac"],"pref":"ab"}' },
    { label: 'Single word', input: '{"words":["cat"],"pref":"ca"}' },
    { label: 'No word starts with the prefix', input: '{"words":["win","loops"],"pref":"code"}' },
    { label: 'Every word matches a one-letter prefix', input: '{"words":["pay","pact","pun"],"pref":"p"}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <WordListView run={run} step={step} />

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

export default function Problem2185Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
