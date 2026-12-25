import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin the running count at zero.' },
    { id: 'count', label: 'Count words', description: 'Add one for each word that starts and ends with a vowel.' },
    { id: 'query', label: 'Queries', description: 'Subtract two running totals to get the count in a range.' },
    { id: 'done', label: 'Complete', description: 'Report every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with words (1 to 10 lowercase words) and queries ([l, r] pairs)',
  url: 'https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/',
  complexity: 'O(n + q) time after building the running counts. The visualization caps input at 10 words and 10 queries.',
  question: "Count the words in an index range that start and end with a vowel, for each query.",
  approaches: [
    { name: "Running counts", intuition: "Build a prefix count of valid words, then subtract for each query range.", time: "O(n + q)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"words":["aba","bcb","ece","aa","e"],"queries":[[0,2],[1,4],[1,1]]}' },
    { label: 'Example 2', input: '{"words":["a","e","i"],"queries":[[0,2],[0,1],[2,2]]}' },
    { label: 'Single word', input: '{"words":["a"],"queries":[[0,0]]}' },
    { label: 'Repeated qualifying words', input: '{"words":["ae","ae","ea"],"queries":[[0,1],[1,2],[2,2]]}' },
    { label: 'Six-letter boundary words', input: '{"words":["aaaaaa","bbbbbb","uuuuuu","zzzzzz"],"queries":[[0,3],[1,1],[2,2]]}' },
    { label: 'No qualifying word in range', input: '{"words":["bcd","xyz","fgh"],"queries":[[0,2],[1,1]]}' },
    { label: 'Long run: 10 words and 10 queries', input: '{"words":["tkvyxo","lovypg","zglgde","jcbcbm","jgzufg","fcjapu","dutcbu","xyrcby","hqpgju","vmnsrs"],"queries":[[0,3],[1,4],[2,5],[3,6],[4,7],[5,8],[6,9],[7,9],[8,9],[9,9]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="words" length={run.input.words.length} valueAt={index => run.input.words[index]} active={step.index}
      roleAt={index => step.range && index >= step.range[0] && index <= step.range[1] ? 'in range' : step.flags?.[index] ? 'vowel' : ''} />
    <output aria-label="Running totals">{`Running totals: ${step.running.join(', ')}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function VowelStringsInRange() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A running total turns any range count into one subtraction: the count from l to r is running[r + 1] minus running[l].</p>
    <p>Each word is checked once, so the queries cost nothing beyond their subtraction.</p>
  </>} />
}
