import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import SpanTextView from './SpanTextView'
import { buildTrace, parseInput, code, python } from './algorithm.js'

const definition = {
  number: '1065',
  phases: [
    { id: 'start', label: 'Start', description: 'No pairs found yet.' },
    { id: 'position', label: 'Position', description: 'Try every word at this start.' },
    { id: 'miss', label: 'Miss', description: 'The word does not begin here.' },
    { id: 'hit', label: 'Hit', description: 'The word begins here.' },
    { id: 'duplicate', label: 'Duplicate', description: 'This pair is already recorded.' },
    { id: 'record', label: 'Record', description: 'Add the new pair.' },
    { id: 'sort', label: 'Sort', description: 'Order by start, then end.' },
    { id: 'done', label: 'Result', description: 'Report every pair.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with text and words (non-empty strings)',
  url: 'https://leetcode.com/problems/index-pairs-of-a-string/description/',
  complexity: 'O(n * W * L) time for text length n, W words and longest word length L, plus a sort of the pairs; O(p) space for p pairs. The visualization caps text at 30 characters, 8 words and 10 characters per word; the official bounds are not verified.',
  intuition: 'Try each word at each start position, and repeat until every start has been tried. Then sort the pairs.',
  question: "Find every substring of a text that matches a word in a list, and return the index pairs sorted.",
  approaches: [
    { name: "Check each start and word", intuition: "For each start position and each word, compare the text; collect the pairs and sort them.", time: "O(n * W * L + p log p)", space: "O(p)" },
  ],
  examples: [
    { label: 'Three words', input: '{"text":"abracadabra","words":["abra","cad","ra"]}' },
    { label: 'Overlapping', input: '{"text":"aaaa","words":["aa"]}' },
    { label: 'No match', input: '{"text":"abc","words":["x","y"]}' },
    { label: 'Single letter match', input: '{"text":"a","words":["a"]}' },
    { label: 'Duplicate word listed twice', input: '{"text":"abc","words":["abc","abc"]}' },
    { label: 'Largest input: 30 characters, 8 words', input: '{"text":"abcdefghijklmnopqrstuvwxyzabcd","words":["abc","xyz","cd","zzzzzzzzzz","bcd","efg","a","wxyz"]}' },
    { label: 'Long run: 30 characters', input: '{"text":"aabccaccabcccaaccbbcaaabcaccab","words":["ab","aaa","a","c","a","c","c","bab"]}' },
  ],
}

export default function IndexPairsOfAString() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <SpanTextView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message} Every start position is tried against every word, so overlapping occurrences are all found; the final sort puts the spans in order.</p>}
    />
  )
}
