import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1491',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a salary list (JSON)',
  url: 'https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/',
  complexity: 'O(n) time and O(1) extra space: one pass tracks the total, lowest and highest values.',
  question: "Return the average salary after removing the lowest and highest values.",
  approaches: [
    { name: "Single-pass totals", intuition: "Track the sum, minimum and maximum, then average the rest.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed five', input: '{"salary":[7200,1800,5400,9100,3300]}' },
    { label: 'Repeated lowest', input: '{"salary":[4100,4100,9800,6500,2300]}' },
    { label: 'Three, middle kept', input: '{"salary":[1000,2000,1000000]}' },
    { label: 'Twelve salaries', input: '{"salary":[5200,3100,8800,4400,6000,2700,9900,3600,7300,4800,5500,6100]}' },
    { label: 'Equal trio', input: '{"salary":[3000,3000,3000]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const { salary } = run.input
    const { index, lowest, highest, total, count } = step.snapshot
    const top = Math.max(...salary)
    return <>
      <div role="img" aria-label="Salary bars" style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 160 }}>
        {salary.map((value, i) => <div key={i} data-index={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
          <div style={{
            width: '100%', height: `${(value / top) * 120}px`, boxSizing: 'border-box',
            background: value === lowest && i <= (index ?? -1) ? '#fca5a5' : value === highest && i <= (index ?? -1) ? '#fde68a' : '#7dd3fc',
            border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
          }} />
          <small style={{ fontFamily: 'monospace' }}>{value}</small>
        </div>)}
      </div>
      <p>Lowest {lowest}, highest {highest}, running total {total} across {count} salaries.</p>
    </>
  }
const renderReasoning = () => <>
    <p><strong>Track extremes as you go:</strong> the minimum and maximum can be updated in the same pass that builds the total, so no sorting is needed.</p>
    <p><strong>Remove exactly one of each:</strong> subtract one minimum and one maximum from the total, then divide by the count that remains.</p>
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

export default function AverageSalary() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
