import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import JoinGridView from './JoinGridView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1181',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'List of phrases (e.g. ["writing code","code rocks"])',
  url: 'https://leetcode.com/problems/before-and-after-puzzle/',
  complexity: 'O(n² · w) time for n phrases with w words each, plus a sort of the distinct results. The visualization caps the input at 12 phrases of at most 6 words; the official bounds were not verified.',
  question: "Merge phrases whose last word matches another phrase's first word, and return the distinct merged phrases in sorted order.",
  approaches: [
    { name: "Hash by first word", intuition: "Index phrases by their first word, then pair each phrase with those whose first word matches its last word.", time: "O(n^2 x w)", space: "O(n x w)" },
  ],
  examples: [
    { label: 'One join', input: '["red blue","blue green","green sea"]' },
    { label: 'Repeated phrase', input: '["ink pen","pen cap","ink pen","cap"]' },
    { label: 'Single phrase', input: '["solo"]' },
    { label: 'Matching words in reverse order', input: '["red sea","sea red"]' },
    { label: 'Largest phrase list', input: '["ink pen","pen cap","cap top","top ink","red sea","sea red","ink cap","pen top","cap red","top sea","red ink","sea pen"]' },
    { label: 'Long run: 12 phrases', input: '["ink ink sea","red sea","ink ink top top ink","cap cap cap cap cap sea","cap top red","red top pen red sea","cap red cap","top cap red pen top","sea sea cap ink sea ink","sea ink cap","pen ink pen red","top cap"]' },
  ],
}

export default function BeforeAndAfterPuzzle() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <JoinGridView run={run} step={step} />}
      renderReasoning={({ run, step }) => (
        <p>
          Every ordered pair of different positions is checked once: the last word of the first phrase must equal the first word of the second.
          {run ? ` ${run.answer.length} distinct phrase${run.answer.length === 1 ? '' : 's'} result.` : ''} {step.isNew === false ? 'A repeated merge is kept once, because the result is a set.' : ''}
        </p>
      )}
    />
  )
}
