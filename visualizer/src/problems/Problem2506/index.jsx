import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import HashMapView from '../../components/shared/HashMapView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Empty map', description: 'No letter set has been seen yet.' },
    { id: 'word', label: 'Key and count', description: 'Look up the word’s letter set, add the matches, then count this word.' },
    { id: 'done', label: 'Pairs', description: 'Report the total number of similar pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Words as JSON: {"words": [...]}',
  url: 'https://leetcode.com/problems/count-pairs-of-similar-strings/',
  complexity: 'O(n * L log L) time for n words of length L, and O(n) space. The visualization caps input at 12 words.',
  question: "Count pairs of words that are made of the same set of letters.",
  approaches: [
    { name: "Key by letter set", intuition: "Map each word to a key of its distinct letters, then count the pairs within each key.", time: "O(n * L log L)", space: "O(n)" },
    { name: "Pairwise comparison", intuition: "Compare every pair of words by their letter sets.", time: "O(n^2 * L)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"words":["aba","aabb","abcd","bac","aabc"]}' },
    { label: 'Example 2', input: '{"words":["aabb","ab","ba"]}' },
    { label: 'Single word', input: '{"words":["a"]}' },
    { label: 'Same letter sets', input: '{"words":["ab","ba","aabb","abab"]}' },
    { label: 'Longest words', input: '{"words":["abcdefghij","jihgfedcba","aaaaaaaaaa","abcdefghij","bbbbbbbbbb","aabbccddee","eeddccbbaa","fedcbafedc","abcdef","fedcba","ffffffffff","a"]}' },
    { label: 'Long run: 12 words', input: '{"words":["adbdefedfb","dbecaacfca","dcfddcaaaf","bddecec","afb","b","aacafcdca","bccabf","cdceafacc","abaebde","ffacfeedfe","bffbaeeefb"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Words" length={run.input.words.length} valueAt={i => run.input.words[i]} active={step.index ?? -1} />
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Pairs so far">{`Similar pairs so far: ${step.result}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SimilarStrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Only the set of distinct letters matters, so each word is reduced to a key. Words with the same key are similar.</p>
    <p>Counting earlier words with the same key gives each pair exactly once.</p>
  </>} />
}
