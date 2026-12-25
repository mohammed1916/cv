import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import BurstyCalendarView from './BurstyCalendarView'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases, examples, complexity, inputLabel } from './algorithm'

const definition = {
  question: "Find users whose busiest seven-day stretch in February 2024 holds at least half of their February posts.",
  approaches: [
    { name: "Windows that start on a post day", intuition: "Only windows starting on a day the user posted need checking, so slide over those days and compare each window to half the total.", time: "O(p log p) for p posts", space: "O(p)" },
  ],
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel, complexity, examples,
  url: `https://leetcode.com/problems/${meta.slug}/`,
}

const renderVisualStep = ({ run, step }) => <BurstyCalendarView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindBurstyBehavior() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The rule simplifies. The average is the post count over 4, and twice that is half the post count. So a user is bursty exactly when some 7-day stretch holds at least half of their February posts.</p>
    <p>A window only needs to start on a day the user posted. Any other window can be slid forward to its first post without losing a post, so the busiest window always has a post on its first day.</p>
    <p>Dates outside 1 to 28 February are dropped first, including 29 February, which this count of four weeks leaves out. A window that starts late in the month, drawn with a dashed right edge, runs past the end but can only ever count posts up to 28 February.</p>
    <p>In SQL the same count is a window function over a date range. The two figures are computed row by row, so the query keeps the largest of each for the user.</p>
  </>} />
}
