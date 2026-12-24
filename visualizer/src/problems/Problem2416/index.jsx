import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import TrieStateDiagram from '../../components/shared/TrieStateDiagram'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with words (JSON list of lowercase strings)',
  url: 'https://leetcode.com/problems/sum-of-prefix-scores-of-strings/',
  complexity: 'O(total length) time and space for the trie. The visualization caps input at 6 words of up to 6 letters.',
  question: "For each word, count the words in the list that have it as a prefix, including itself.",
  approaches: [
    { name: "Prefix trie counts", intuition: "Insert all words into a trie and count how many words pass through each node.", time: "O(total length)", space: "O(total length)" },
  ],
  examples: [
    { label: 'Own: three words and one letter', input: '{"words":["xyz","yz","q"]}' },
    { label: 'Single word', input: '{"words":["abcd"]}' },
    { label: 'Single letter', input: '{"words":["a"]}' },
    { label: 'Duplicate words', input: '{"words":["ab","ab","ab"]}' },
    { label: 'Longest words', input: '{"words":["abcdef","bcdef","cdef","def"]}' },
    { label: 'Long run: 6 words', input: '{"words":["h","qummm","e","lhm","mmom","hucxx"]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <TrieStateDiagram nodes={step.nodes} activeNode={step.activeNode} />
    <p className="algorithm-readout">Each node shows how many words pass through its prefix. A word's score adds those counts along its own path.</p>
    <output aria-label="Scores">{`Answer so far: ${step.answer.join(', ') || 'none'}${step.score === null ? '' : `. Current word score ${step.score}`}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SumOfPrefixScores() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A prefix shared by several words is one trie node, and its pass count is how many words go through it.</p>
    <p>The score of a word is the sum of pass counts along its path, so the work is proportional to the total length of the words.</p>
  </>} />
}
