import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'trie', label: 'Trie', description: 'Store every word in a trie.' },
    { id: 'reach', label: 'Reach', description: 'Walk the trie from each target position.' },
    { id: 'relax', label: 'Cost', description: 'Spread the cheapest piece count forward through the target.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum count, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with words and target (JSON)',
  url: 'https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/',
  complexity: 'O(total word length + m * L) time, where m is the target length and L is the longest word. The visualization caps sizes.',
  question: "Split a target string into the fewest valid strings, where each piece is a prefix of one of the given words, for larger inputs.",
  approaches: [
    { name: "Prefix matching with a trie", intuition: "Use a trie of the words so each target position finds the longest matching prefixes quickly.", time: "O(total word length + m * L)", space: "O(total word length)" },
  ],
  examples: [
    { label: 'Three words, shared letters', input: '{"words":["xy","yz","zx"],"target":"xyzzx"}' },
    { label: 'Overlapping', input: '{"words":["abababab","ab"],"target":"ababaababa"}' },
    { label: 'Single letter', input: '{"words":["a"],"target":"a"}' },
    { label: 'Equal words tie', input: '{"words":["aa","aa"],"target":"aaaa"}' },
    { label: 'Overlapping words', input: '{"words":["aba","bab"],"target":"ababab"}' },
    { label: 'Long run: five generated words', input: '{"words":["aba","ab","bab","baba","a"],"target":"babababababa"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Target characters" length={run.input.target.length} valueAt={i => run.input.target[i]} active={step.p} />
    <table aria-label="Reach and cost">
      <thead><tr><th>Position</th><th>Reach</th><th>Cost</th></tr></thead>
      <tbody>{run.input.target.split('').map((ch, i) => <tr key={i}>
        <td>{i}</td><td>{step.reach[i] ?? ''}</td><td>{step.cost.length > i ? String(step.cost[i]) : ''}</td>
      </tr>)}</tbody>
    </table>
    <output aria-label="Result">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumValidStringsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A trie answers, for each target position, the longest prefix of any word that matches there in one walk.</p>
    <p>Because every shorter prefix is also valid, the cost DP only needs the reach value at each position.</p>
  </>} />
}
