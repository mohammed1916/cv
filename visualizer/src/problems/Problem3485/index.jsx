import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Count how many words share each prefix.' },
    { id: 'remove', label: 'Remove', description: 'Take one word out of the counts.' },
    { id: 'record', label: 'Record', description: 'Record the longest prefix still shared by k words, then put the word back.' },
    { id: 'done', label: 'Complete', description: 'Report the answer for every removal.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with words (2 to 8 lowercase words, up to 5 letters) and k (1 to words minus 1)',
  url: 'https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/',
  complexity: 'O(n * L^2) time for n words of length L, using prefix counts. The visualization caps the input at 8 words.',
  question: "Find the longest common prefix among k strings after removing one string.",
  approaches: [
    { name: "Prefix counts", intuition: "Count prefix occurrences so that each candidate removal is checked quickly.", time: "O(n L^2)", space: "O(n L)" },
  ],
  examples: [
    { label: 'Four short words, k two', input: '{"words":["ab","cde","fg","hi"],"k":2}' },
    { label: 'Single word', input: '{"words":["ab","abc","a"],"k":1}' },
    { label: 'Two words with k 1', input: '{"words":["ab","cd"],"k":1}' },
    { label: 'Equal words tie', input: '{"words":["ab","ab","ab"],"k":2}' },
    { label: 'Largest words and k', input: '{"words":["zzzzz","a","zzzzz","b","zzzzz","c","d","e"],"k":7}' },
    { label: 'Long run: 8 words', input: '{"words":["muq","im","pfgrn","moomw","d","dfba","b","wdgvw"],"k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Words" length={run.input.words.length} valueAt={index => run.input.words[index]} active={step.removed} />
    <output aria-label="Answers">{`Answers so far: [${step.answer.join(', ')}]`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestPrefixAfterRemoval() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two words share a prefix of length d exactly when their first d letters match, so the number of words sharing each prefix is a count that can be updated.</p>
    <p>Removing a word lowers the counts of only its own prefixes, so each removal needs one pass over those prefixes and then one restore.</p>
  </>} />
}
