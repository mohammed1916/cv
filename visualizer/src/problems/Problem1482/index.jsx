import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const examples = [
  { label: 'Feasible in the middle', input: '{"bloomDay":[7,3,9,2,8,4,6,5],"m":2,"k":3}' },
  { label: 'Too few flowers', input: '{"bloomDay":[4,9,2],"m":2,"k":2}' },
  { label: 'Single bouquet', input: '{"bloomDay":[5,1,4],"m":1,"k":2}' },
  { label: 'Repeated bloom days', input: '{"bloomDay":[4,4,4,4],"m":2,"k":2}' },
  { label: 'Late bloom', input: '{"bloomDay":[1000000000,1,1000000000],"m":1,"k":1}' },
  { label: 'Twelve flowers, three bouquets', input: '{"bloomDay":[9,4,4,12,1,7,7,3,15,2,8,6],"m":3,"k":2}' },
]

const definition = {
  question: "Find the earliest day on which m bouquets of k adjacent flowers can be made.",
  approaches: [
    { name: "Binary search on the answer", intuition: "Search over days; for a day, a greedy scan checks whether enough bouquets fit.", time: "O(n log(max day - min day))", space: "O(1)" },
  ],
  number: '1482', phases, parse: parseInput, build: buildTrace, code, python, examples,
  inputLabel: 'Garden (JSON object with bloomDay, m and k)',
  url: 'https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/',
  complexity: 'O(n log(max day - min day)) time and O(1) extra space. The visualization caps the garden at 60 flowers.',
}

const renderVisual = ({ run, step }) => {
      const s = step.snapshot
      const days = run.input.bloomDay
      const lo = s.lo ?? Math.min(...days), hi = s.hi ?? Math.max(...days)
      return <>
        <AnswerRangeBar title="Search range for the day" min={Math.min(...days)} max={Math.max(...days)} low={lo} high={hi}
          probe={s.mid ?? null} verdict={s.ok ?? null} />
        <IndexedSequence label="Bloom day of each flower" length={days.length} valueAt={i => days[i]} active={-1}
          roleAt={i => (s.mid !== null && s.mid !== undefined ? (days[i] <= s.mid ? 'bloomed by test day' : '') : '')} />
      </>
    }
const renderReasoning = ({ step }) => <>
      <p>The test "can we make m bouquets by day d" only becomes easier as d grows, so the earliest working day is found by binary search over the day range.</p>
      <p>{step.message}</p>
    </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function BouquetDaysVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
