import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HourLanesView from './HourLanesView'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases, examples, complexity, inputLabel } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel, complexity, examples,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  question: "For each city, find the hour or hours with the most calls.",
  approaches: [
    { name: "Group by city and hour", intuition: "Count calls per city and hour, then keep the hours with the maximum count for each city.", time: "O(n)", space: "O(n)" },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <HourLanesView step={step} />

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function FindPeakCallingHours() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Only the hour of day matters, so calls from different dates land in the same group. Grouping by both city and hour gives one bar per hour in each city.</p>
    <p>RANK is the right window function because tied counts share rank 1. ROW_NUMBER would keep one tied hour and silently lose the others.</p>
    <p>The partition is per city, so a quiet city still reports its own peak even when another city is far busier.</p>
  </>} />
}
