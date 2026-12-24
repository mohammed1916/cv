import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3839,
  phases: [
    { id: 'word', label: 'Bucket', description: 'Place each long-enough word under its first k letters.' },
    { id: 'done', label: 'Result', description: 'Count the buckets holding at least two words.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with words (lowercase strings) and k',
  url: 'https://leetcode.com/problems/number-of-prefix-connected-groups/',
  complexity: 'O(total length) time with a hash map from prefix to count.',
  question: "Count the groups of words that share a common prefix of length k with at least two words.",
  approaches: [
    { name: "Bucket by prefix", intuition: "Words that share their first k letters form one group, so bucket the words by that prefix and count buckets of size two or more.", time: "O(total length)", space: "O(words)" },
  ],
  examples: [
    { label: 'Two groups', input: '{"words":["ant","anvil","bee","beetle","cat"],"k":2}' },
    { label: 'Short words', input: '{"words":["sun","sunny","sea","tea","sea"],"k":3}' },
    { label: 'One word', input: '{"words":["a"],"k":1}' },
    { label: 'Equal words', input: '{"words":["ab","ab","ab"],"k":2}' },
    { label: 'Twelve words of six letters', input: '{"words":["abcdef","bcdefa","cdefab","defabc","efabcd","fabcde","abcdef","bcdefa","cdefab","defabc","efabcd","fabcde"],"k":6}' },
    { label: 'Long run: 12 words', input: '{"words":["sqbgpn","wpgue","xrwym","oc","zb","ol","dhb","ck","dmh","lzc","c","eglvvg"],"k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Words in input order" length={run.input.words.length} active={step.at}
      valueAt={index => run.input.words[index]}
      roleAt={index => run.input.words[index].length < run.input.k ? 'too short' : run.input.words[index].slice(0, run.input.k) === step.key ? `prefix ${step.key}` : ''} />
    <table aria-label="Prefix buckets">
      <thead><tr><th>prefix of length {run.input.k}</th><th>words</th></tr></thead>
      <tbody>{step.buckets.map(([key, count]) => <tr key={key} data-current={step.key === key ? 'yes' : undefined}>
        <td>{key}</td><td>{count}{count >= 2 ? ' (group)' : ''}</td></tr>)}</tbody>
    </table>
    <output aria-label="Current word">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfPrefixConnectedGroups() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Sharing the same first k letters is an equivalence: if a and b match, and b and c match, then a and c match.</p>
    <p>So each bucket is one connected group, and only buckets with two or more words count.</p>
  </>} />
}
