import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Letters', description: 'Collect the letters that appear in the words.' },
    { id: 'length', label: 'Length', description: 'Try every string of the current length.' },
    { id: 'found', label: 'Contains', description: 'This string keeps every word as a subsequence.' },
    { id: 'done', label: 'Result', description: 'Report one entry per letter-count profile.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with words (distinct two-letter strings)',
  url: 'https://leetcode.com/problems/frequencies-of-shortest-supersequences/',
  complexity: 'Exhaustive search over strings of the shortest length: exponential in the number of letters, so the visualization caps the input at 4 words and 4 letters.',
  question: "Find the shortest strings that contain every given word as a subsequence, and count how many such strings exist per letter.",
  approaches: [
    { name: "Length first, then enumerate", intuition: "Find the shortest length, then enumerate strings of that length that cover every word.", time: "Exponential in letters", space: "O(length)" },
  ],
  examples: [
    { label: 'Two swapped words', input: '{"words":["xy","yx"]}' },
    { label: 'Shared first letter', input: '{"words":["mm","mn"]}' },
    { label: 'Single word', input: '{"words":["ab"]}' },
    { label: 'Shared first letter tie', input: '{"words":["aa","ab"]}' },
    { label: 'Four words, four letters', input: '{"words":["ab","cd","ad","cb"]}' },
    { label: 'Long run: 4 words', input: '{"words":["ab","cd","bc","da"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="words" length={run.input.words.length} valueAt={i => run.input.words[i]} active={-1} />
    <output aria-label="Candidate string">{`candidate = ${step.candidate || 'none yet'}`}</output>
    <output aria-label="Profiles found">{`profiles = ${run.result.length}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FrequenciesOfShortestSupersequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A shortest common supersequence uses only letters from the words, and its length is found by trying lengths upward.</p>
    <p>Two supersequences with the same letter counts are permutations of each other, so only one count array is kept.</p>
  </>} />
}
