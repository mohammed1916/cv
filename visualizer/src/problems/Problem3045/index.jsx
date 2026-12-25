import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import { buildTrace, parseInput, code, python } from './algorithm'
import PrefixSuffixChain from './PrefixSuffixChain'

const definition = {
  phases: [
    { id: 'start', label: 'Empty trie', description: 'Start with no words stored.' },
    { id: 'check', label: 'Match', description: 'Walk the word’s letter pairs and add the counts found on the way.' },
    { id: 'insert', label: 'Store', description: 'Store the word’s letter pairs in the trie.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with words (JSON list of lowercase strings)',
  url: 'https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/',
  complexity: 'O(total length) time and space, because each word is walked once for matching and once for storing. The visualization caps input at 8 words.',
  question: "Count the pairs where one word is both a prefix and a suffix of another, for a large input.",
  approaches: [
    { name: "Trie over paired characters", intuition: "Store each word as a trie of paired prefix and suffix characters so matches are counted in one walk.", time: "O(total length)", space: "O(total length)" },
    { name: "Pairwise check", intuition: "Test every pair of words directly.", time: "O(n^2\u00b7L)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"words":["x","xy","xyx","xyxy"]}' },
    { label: 'Example 2', input: '{"words":["bo","bobo","ob","bob"]}' },
    { label: 'Single word', input: '{"words":["x"]}' },
    { label: 'Equal words', input: '{"words":["xy","yx","xy"]}' },
    { label: 'Six-letter words', input: '{"words":["abcdef","abcabc","ababab"]}' },
    { label: 'Long run: 8 words', input: '{"words":["x","yxyxyx","xyxyx","yxyx","xyx","yx","x","yxyxyx"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <PrefixSuffixChain run={run} step={step} />
    <p><strong>Current word:</strong> {step.word ?? 'none'}</p>
    <output aria-label="Trie count">{`${step.message} Total ${step.total}.`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountPrefixSuffixPairsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A word is a prefix and suffix of another word exactly when its letter pairs, read from the outside in, match the start of the other word’s pairs.</p>
    <p>The trie stores each earlier word’s pair path with a count of words ending there, so one walk collects every match.</p>
  </>} />
}
