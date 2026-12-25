import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Only the empty prefix is buildable.' },
    { id: 'build', label: 'Buildable', description: 'Its shorter prefix is already buildable.' },
    { id: 'skip', label: 'Blocked', description: 'Its shorter prefix is missing from the set.' },
    { id: 'done', label: 'Complete', description: 'The longest buildable word wins; ties go alphabetically.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Words (JSON object with a words array)',
  url: 'https://leetcode.com/problems/longest-word-in-dictionary/',
  complexity: 'O(n log n + total letters) for sorting and set lookups.',
  question: "Find the longest word that can be built one letter at a time from other words in the list.",
  approaches: [
    { name: "Set of buildable words", intuition: "Keep words whose every prefix is also buildable, and pick the longest, smallest among ties.", time: "O(total chars)", space: "O(total chars)" },
  ],
  examples: [
    { label: 'Chain', input: '{"words":["m","ma","mat","mate","matter","mad"]}' },
    { label: 'Gap', input: '{"words":["k","kn","knot","kno","knight"]}' },
    { label: 'Single word', input: '{"words":["a"]}' },
    { label: 'No chain', input: '{"words":["ab","ba"]}' },
    { label: 'Equal lengths never chain', input: '{"words":["ab","ac","ad"]}' },
    { label: 'Long run: 200 words', input: '{"words":["bcaa","caccbc","abacab","a","ccbbb","bbbccc","a","aca","bbbc","cbcb","aaac","bcac","a","aaabc","a","ccab","caba","bcab","ca","aababc","cbbc","aaac","bbca","ccbcba","ababc","b","a","babacb","a","bcc","b","ab","c","c","bbbb","a","bcaba","caa","baabab","babc","baa","abaa","cbcc","bab","bcb","ccbcb","babca","bb","c","bacaac","ba","cc","ca","bbbcba","cccc","ca","aab","cb","bca","bcbba","baabbc","ca","abcaca","cacabc","ccbc","abacac","abbcaa","caa","accb","bcb","ababca","abaab","cccaaa","a","acba","cbbaac","baacb","acc","ba","abca","c","cbb","baac","ccacb","cabcab","aa","b","abbcb","aabb","acccaa","c","aba","aaab","b","cabbcc","cbaaba","cc","ca","baaacc","ac","abca","b","cbabac","caab","cbcacb","bbaa","cacc","caabb","bbcca","caab","baaccb","accab","b","baab","bab","cbaaa","bba","acabbb","accc","cbbbc","bc","b","caaca","baccb","accbc","ba","aba","cab","bc","ba","accaba","c","aaaba","ab","bab","cbaaa","caba","c","acbabc","c","cbabbb","caccca","bcb","ba","ba","acaa","aac","cbbcac","bc","babbb","c","bcbbb","cbccac","babaaa","aabaa","bba","bbcaab","cbcbaa","ca","acc","ccbcb","babbbb","b","ccca","ca","aa","b","cabacb","aba","ba","bbaa","ca","abb","aca","aacaac","cb","bbbbca","accbb","baaaab","aaaac","ccc","bcaa","bcbaa","bcb","bca","cb","acc","cbbb","c","aaccc","a","bcc","acbaac","ab","a","abaacb","ccab","ccabbc","bc","ba"]}' },
  ],
}

export default function LongestWordInDictionary() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Words" length={run.input.length} valueAt={k => run.input[k]} active={run.input.indexOf(step.current)} />
    <RecordStateTable label="Words checked shortest first" columns={['word', 'parent', 'buildable']}
      rows={step.rows.map(r => ({ word: r.word, parent: r.parent, buildable: r.buildable ? 'yes' : 'no' }))}
      activeRow={step.rows.findIndex(r => r.word === step.current)} />
    <output aria-label="Best word">{`Best so far: ${step.best || 'none'}`}</output>
  </>} renderReasoning={({ step }) => <>
    <p>A word is buildable when the word without its last letter is buildable. Checking shorter words first means each parent is already decided.</p>
    <p>Among buildable words, the longest wins. Because the scan is alphabetical within a length, the first longest word found is the smallest one.</p>
    {step.phase === 'done' && <p>{step.message}</p>}
  </>} />
}
