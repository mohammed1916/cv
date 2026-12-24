import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import ChocolateSplitView from './ChocolateSplitView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with prices and queries ([k, m] pairs)',
  url: 'https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/',
  complexity: 'O(q * n log n) time and O(n) extra space for q queries over n prices, since each query sorts its per-chocolate values. The visualization caps prices at 10 and queries at 5; the official bounds are not verified here.',
  question: "Given chocolate prices and a set of queries, find the smallest relative loss from buying the chocolates for each query value.",
  approaches: [
    { name: "Sort per query", intuition: "For each query, compute the adjusted values and sort them to choose the cheapest ones.", time: "O(q n log n)", space: "O(n)" },
    { name: "Sorted prefix with incremental updates", intuition: "Keep the chocolates sorted and update the adjusted values as queries change.", time: "O((n + q) log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed prices', input: '{"prices":[2,5,9],"queries":[[4,2]]}' },
    { label: 'Two budgets', input: '{"prices":[10,2,7],"queries":[[3,1],[8,2]]}' },
    { label: "Single price", input: "{\"prices\":[5],\"queries\":[[1,0]]}" },
    { label: "Equal prices", input: "{\"prices\":[4,4,4,4],\"queries\":[[4,2],[4,4]]}" },
    { label: "Largest budget with cheap items", input: "{\"prices\":[20,20,20,1,1,1,1,1,1,1],\"queries\":[[20,10],[1,0],[20,1]]}" },
    { label: "Long run: 10 seeded prices", input: "{\"prices\":[17,6,19,16,13,14,15,20,5,10],\"queries\":[[17,6],[19,1],[13,0],[15,2],[5,7]]}" },
  ],
}

const renderVisual = ({ run, step }) => <ChocolateSplitView run={run} step={step} />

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

export default function Problem2819Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={({ run, step }) => <>
      <p>Bob&apos;s share per chocolate is min(price, k) and Alice&apos;s is the remainder. Their difference is independent for each chocolate, so the best m chocolates are the m smallest differences.</p>
      <p>{run ? `Answers: ${run.result.join(', ')}.` : ''}</p>
    </>} />
}
