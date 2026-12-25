import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2114',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Sentences as a JSON array of lowercase strings',
  url: 'https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/',
  complexity: 'O(total length) time and O(1) extra space beyond the split.',
  question: "Return the largest number of words in any sentence, where words are separated by single spaces.",
  approaches: [
    { name: "Count spaces and add one", intuition: "Each sentence has one more word than it has spaces, so count spaces per sentence and keep the maximum.", time: "O(total length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Middle sentence wins', input: '["one two","red blue green","solo"]' },
    { label: 'Single words', input: '["a","b"]' }, { label: "Single sentence", input: "[\"a\"]" }, { label: "Equal sentences", input: "[\"ab\",\"ab\"]" }, { label: "Longest sentence", input: "[\"abcdefghij klmnopqrst uvwxyzabcd efghijk\"]" }, { label: "Long run: 12 sentences", input: "[\"scar zw\",\"m rzmsz zuvv shy\",\"ckmk harv ddey bew\",\"h es qc\",\"fm\",\"f cmass\",\"lag ubxh b b\",\"c w k pjgi\",\"ml etbop lmnh\",\"j kvaru hxbei\",\"lzx w\",\"noz ffc opcj uinn\"]" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Word count of each sentence" length={run.input.sentences.length} valueAt={i => step.counts[i] ?? '–'} active={step.i} roleAt={i => (i === step.bestAt ? 'largest' : '')} />
          <p>Largest so far: {step.best}</p>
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

export default function Problem2114Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Each sentence has one more word than it has spaces, so count spaces per sentence and keep the maximum."}</p>}
    />
  );
}
