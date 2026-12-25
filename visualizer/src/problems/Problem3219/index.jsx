import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Order both cut lists from most expensive to cheapest.' },
    { id: 'horizontal', label: 'Horizontal', description: 'Cut the next horizontal line; it crosses every vertical piece.' },
    { id: 'vertical', label: 'Vertical', description: 'Cut the next vertical line; it crosses every horizontal piece.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum total cost.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with m, n, horizontalCut (m minus 1 costs) and verticalCut (n minus 1 costs)',
  url: 'https://leetcode.com/problems/minimum-cost-for-cutting-cake-ii/',
  complexity: 'O(m log m + n log n) time after sorting the costs. The visualization caps the cake at 30 by 30; the algorithm is the same for the larger limits.',
  question: "Find the minimum total cost of cutting a larger cake with horizontal and vertical cuts, where each cut's cost is multiplied by the pieces it crosses.",
  approaches: [
    { name: "Greedy by most expensive cut", intuition: "Make the most expensive cut first, since a later cut is multiplied by at least as many pieces.", time: "O(m log m + n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three by five board', input: '{"m":3,"n":5,"horizontalCut":[4,7],"verticalCut":[2,9,5,1]}' },
    { label: 'Own: 2 by 3 grid', input: '{"m":2,"n":3,"horizontalCut":[4],"verticalCut":[6,1]}' },
    { label: 'Single cell', input: '{"m":1,"n":1,"horizontalCut":[],"verticalCut":[]}' },
    { label: 'Equal costs tie', input: '{"m":2,"n":2,"horizontalCut":[1],"verticalCut":[1]}' },
    { label: 'Largest column of cuts at 100', input: '{"m":30,"n":1,"horizontalCut":[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100],"verticalCut":[]}' },
    { label: 'Long run: 30 by 30 grid', input: '{"m":30,"n":30,"horizontalCut":[100,81,44,94,90,71,90,47,16,60,10,46,100,62,33,94,51,85,20,98,82,9,68,8,12,80,17,79,93],"verticalCut":[17,18,55,61,14,87,100,30,11,48,22,18,68,58,73,20,57,92,7,57,57,99,81,18,37,18,53,19,23]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const h = [...run.input.horizontalCut].sort((a, b) => b - a)
    const v = [...run.input.verticalCut].sort((a, b) => b - a)
    return <>
      <IndexedSequence label="Horizontal cut costs (largest first)" length={h.length} valueAt={i => h[i]} active={step.h < h.length ? step.h : -1} roleAt={i => (i < step.h ? 'made' : '')} />
      <IndexedSequence label="Vertical cut costs (largest first)" length={v.length} valueAt={i => v[i]} active={step.v < v.length ? step.v : -1} roleAt={i => (i < step.v ? 'made' : '')} />
      <output aria-label="Piece counts">{`Pieces: ${step.hp} horizontal by ${step.vp} vertical. Total cost: ${step.total}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Cake() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A horizontal cut crosses every vertical strip, so its cost is multiplied by the number of vertical pieces at that moment, and the reverse for vertical cuts.</p>
    <p>Making the most expensive cut first is the greedy choice: a cut made later is multiplied by at least as many pieces.</p>
  </>} />
}
