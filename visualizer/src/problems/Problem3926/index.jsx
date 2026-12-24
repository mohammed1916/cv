import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3926,
  phases: [
    { id: 'start', label: 'Join', description: 'Concatenate the chunks into one text.' },
    { id: 'letter', label: 'Letter', description: 'A letter extends the current word.' },
    { id: 'joiner', label: 'Joiner', description: 'A hyphen between letters stays inside the word.' },
    { id: 'separator', label: 'Separator', description: 'Any other character ends the current word.' },
    { id: 'answer', label: 'Lookup', description: 'Each query reads its count from the table.' },
    { id: 'done', label: 'Return', description: 'Every query has an answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"chunks": [...], "queries": [...]}',
  url: 'https://leetcode.com/problems/count-valid-word-occurrences/',
  complexity: 'O(total length + total query length) with hash lookups. The visualization caps the joined text at 24 characters.',
  question: "Join text chunks, split them into words at separators, and count how many times each query appears as a whole word.",
  approaches: [
    { name: "Join, split, and hash count", intuition: "Concatenate the chunks, split on separators, and count query matches in a hash table.", time: "O(total length + total query length)", space: "O(words)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"chunks":["hello wor","ld hello"],"queries":["hello","world","wor"]}' },
    { label: 'Example 2', input: '{"chunks":["a-b a--b ","a-","b"],"queries":["a-b","a","b"]}' },
    { label: 'Single letter', input: '{"chunks":["a"],"queries":["a"]}' },
    { label: 'Overlapping repeats', input: '{"chunks":["aa aa"],"queries":["aa"]}' },
    { label: 'Longest joined text', input: '{"chunks":["ab-ab ab-ab ab-ab ","abab"],"queries":["ab-ab","ab","b"]}' },
    { label: 'Long run: 4 chunks', input: '{"chunks":["cat-dog ","bird cat","-fox"," dog"],"queries":["cat","dog","cat-dog","fox"]}' },
  ],
}

const renderTrace = ({ step }) => <>
    <IndexedSequence label="Joined text" length={step.s.length} valueAt={j => step.s[j]} active={step.i} />
    <output aria-label="Current word">{`Current word: "${step.current}". Answers: [${step.answers.join(', ')}]`}</output>
    <output aria-label="Step message">{step.message}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function CountValidWordOccurrences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>A word is a maximal run of letters and joiner hyphens. A hyphen is a joiner only when letters sit on both sides of it.</p>
    <p>Counting the words once in a table lets every query be answered with a single lookup.</p>
  </>} />
}
