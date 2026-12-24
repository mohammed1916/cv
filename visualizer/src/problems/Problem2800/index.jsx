import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No candidate has been built yet.' },
    { id: 'try', label: 'Try order', description: 'Merge the three strings in this order and compare the result.' },
    { id: 'better', label: 'New best', description: 'This candidate is shorter, or equally short and smaller.' },
    { id: 'done', label: 'Complete', description: 'Report the shortest candidate.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Three strings (JSON object with a, b and c)',
  url: 'https://leetcode.com/problems/shortest-string-that-contains-three-strings/',
  complexity: 'O(1) orders, each merge O(n^2) for n total letters. The visualization caps each string at 6 letters.',
  question: "Find the shortest string that contains three given strings as substrings, merging overlaps where possible.",
  approaches: [
    { name: "Try all orders with pairwise merging", intuition: "The optimal string comes from merging the three strings in some order, with maximal overlaps at each step.", time: "O(1) orders times O(n^2)", space: "O(n)" },
    { name: "Brute force over candidate strings", intuition: "Enumerate candidate supersequences of increasing length until one contains all three.", time: "exponential in the worst case", space: "O(n)" },
  ],
  examples: [
    { label: 'Three-letter words, one repeated', input: '{"a":"dcb","b":"bdc","c":"ddd"}' },
    { label: 'Mixed lengths, one letter', input: '{"a":"x","b":"yz","c":"xyzx"}' },
    { label: 'Single letters', input: '{"a":"a","b":"b","c":"c"}' },
    { label: 'Equal words', input: '{"a":"aa","b":"aa","c":"aa"}' },
    { label: 'Boundary: six letters each', input: '{"a":"zzzzzz","b":"abcdef","c":"ffffff"}' },
    { label: 'Long run: six letters each', input: '{"a":"pksauf","b":"gzhbcv","c":"otdbwf"}' },
  ],
}

function OrderTable({ frames, current }) {
  const orders = frames.filter(f => f.order)
  return <table aria-label="Merge orders" style={{ borderCollapse: 'collapse', width: '100%', color: 'var(--text)' }}>
    <thead><tr>
      {['Order (p, q, r)', 'Candidate', 'Length', 'Status'].map(h => <th key={h} scope="col" style={{ textAlign: 'left', padding: '4px 8px', borderBottom: '2px solid var(--border, currentColor)' }}>{h}</th>)}
    </tr></thead>
    <tbody>{orders.map((f, i) => {
      const isCurrent = frames.indexOf(f) === current
      const isBest = f.candidate === f.best && f.phase === 'better'
      return <tr key={i} data-current={isCurrent} style={{ background: isCurrent ? 'var(--primary)' : 'transparent', color: isCurrent ? '#fff' : 'var(--text)' }}>
        <td style={{ padding: '4px 8px' }}>{f.order}</td>
        <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{f.candidate}</td>
        <td style={{ padding: '4px 8px' }}>{f.candidate.length}</td>
        <td style={{ padding: '4px 8px' }}>{isBest ? 'new best' : 'not better'}</td>
      </tr>
    })}</tbody>
  </table>
}

const renderVisual = ({ run, step }) => <>
    <section aria-label="Input strings">
      <ol style={{ color: 'var(--text)' }}>
        {['a', 'b', 'c'].map(k => <li key={k}>{`${k} = ${run.input[k]}`}</li>)}
      </ol>
    </section>
    <OrderTable frames={run.frames} current={run.frames.indexOf(step)} />
    <output aria-label="Candidate" style={{ color: 'var(--text)' }}>{`Order: ${step.order || '(none)'}, candidate: ${step.candidate || '(none)'}, best: ${step.best || '(none)'}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ShortestStringThatContainsThree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Some pair of strings is always merged first. Overlapping the ends of two strings saves the most letters, and trying every order covers every merge.</p>
  </>} />
}
