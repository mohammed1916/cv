import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import EmployeeFreeTimeView from './EmployeeFreeTimeView'
import { buildTrace, parseInput, code, python } from './algorithm.js'

const definition = {
  number: '759',
  phases: [
    { id: 'flatten', label: 'Collect', description: 'Gather every busy interval.' },
    { id: 'sort', label: 'Sort', description: 'Order the intervals by start.' },
    { id: 'compare', label: 'Compare', description: 'Check the next interval against reach.' },
    { id: 'gap', label: 'Gap', description: 'A start after reach opens a free gap.' },
    { id: 'extend', label: 'Extend', description: 'Move reach to the latest end seen.' },
    { id: 'done', label: 'Result', description: 'Report the finite free gaps.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'List of employees, each a sorted list of [start, end] busy intervals',
  url: 'https://leetcode.com/problems/employee-free-time/description/',
  complexity: 'O(N log N) time for N total intervals, from the sort; O(N) extra space. The visualization caps input at 4 employees, 5 intervals each and times 0 to 50; the official bounds are not verified.',
  question: "Find the intervals when no employee is busy, given each employee's busy intervals.",
  approaches: [
    { name: "Merge all busy intervals", intuition: "Merge every employee's busy intervals on one timeline; the gaps between them are the free time.", time: "O(N log N)", space: "O(N)" },
  ],
  examples: [
    { label: 'Three employees', input: '[[[2,4],[9,10]],[[3,5]],[[7,8]]]' },
    { label: 'Overlapping busy time', input: '[[[0,2],[6,7]],[[1,3],[11,12]]]' },
    { label: 'Touching busy time', input: '[[[1,2]],[[2,3]]]' }, { label: 'Single employee', input: '[[[2,5]]]' }, { label: 'No busy time', input: '[[],[]]' }, { label: 'Boundary times', input: '[[[0,1],[49,50]],[[0,50]]]' }, { label: 'Long run: four employees, five intervals each', input: '[[[0,1],[2,18],[19,23],[27,30],[36,43]],[[12,14],[17,24],[25,38],[41,43],[44,50]],[[12,15],[18,28],[33,35],[37,38],[43,44]],[[2,9],[11,12],[17,21],[22,24],[39,40]]]' },
  ],
}

export default function EmployeeFreeTime() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <EmployeeFreeTimeView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message} Sweeping the sorted intervals while tracking reach shows every gap that starts after all earlier work has ended.</p>}
    />
  )
}
