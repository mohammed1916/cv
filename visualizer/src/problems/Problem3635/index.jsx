import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

function RideTimeline({ run, step }) {
  const max = Math.max(1, ...run.input.land.map(([o, d]) => o + d), ...run.input.water.map(([o, d]) => o + d))
  const W = 520, scale = v => (v / max) * (W - 40) + 20
  const bar = (y, [open, dur], label, on) => <g key={label}>
    <rect x={scale(open)} y={y} width={Math.max(2, scale(open + dur) - scale(open))} height={18} rx={3} fill={on ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--text)" />
    <text x={scale(open) + 4} y={y + 13} fontSize="11" fill="var(--text)">{label}</text>
  </g>
  return <svg viewBox={`0 0 ${W} 80`} role="img" aria-label="Timeline of the land and water rides" style={{ width: '100%', maxWidth: W }}>
    {run.input.land.map((ride, i) => bar(8, ride, `L${i}`, step.a === i))}
    {run.input.water.map((ride, i) => bar(44, ride, `W${i}`, step.b === i))}
  </svg>
}

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Nothing is chosen; the best finish is unbounded.' },
    { id: 'land', label: 'Land first', description: 'Take a land ride, then a water ride when it opens.' },
    { id: 'water', label: 'Water first', description: 'Take a water ride, then a land ride when it opens.' },
    { id: 'done', label: 'Result', description: 'The smallest finish over every schedule.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with land and water, each a list of [opening time, duration] rides',
  url: 'https://leetcode.com/problems/earliest-finish-time-for-land-and-water-rides-ii/',
  complexity: 'O(L * W) time for L land rides and W water rides. The visualization caps each list at 6 rides.',
  question: "Choose one land ride and one water ride to finish the trip as early as possible, with two lists of rides.",
  approaches: [
    { name: "Try every pair", intuition: "Compare every land ride with every water ride in both orders.", time: "O(L * W)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"land":[[2,8]],"water":[[6,3]]}' },
    { label: 'Several rides', input: '{"land":[[2,15],[30,5]],"water":[[20,10],[40,5]]}' },
    { label: 'One ride per side', input: '{"land":[[0,1]],"water":[[0,1]]}' },
    { label: 'Equal opening times', input: '{"land":[[5,3],[5,3]],"water":[[5,2]]}' },
    { label: 'Largest times and durations', input: '{"land":[[100,100]],"water":[[0,100],[100,1]]}' },
    { label: 'Long run: 6 rides each', input: '{"land":[[90,73],[74,32],[26,48],[29,65],[14,29],[84,6]],"water":[[11,20],[20,4],[90,1],[82,78],[76,8],[87,4]]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <RideTimeline run={run} step={step} />
  <div className="algorithm-workspace__rides" aria-label="Rides">
    <ol aria-label="Land rides">{run.input.land.map(([open, dur], idx) => <li key={idx} data-chosen={step.a === idx ? 'yes' : undefined}>{`land ${idx}: opens ${open}, lasts ${dur}`}</li>)}</ol>
    <ol aria-label="Water rides">{run.input.water.map(([open, dur], idx) => <li key={idx} data-chosen={step.b === idx ? 'yes' : undefined}>{`water ${idx}: opens ${open}, lasts ${dur}`}</li>)}</ol>
  </div>
  <output aria-label="Schedule check">{`${step.order ? `${step.order}: land ${step.a}, water ${step.b}, finish ${step.finish}` : 'no schedule yet'}; best ${step.best === null || step.best === undefined ? 'none' : step.best === Infinity ? 'unbounded' : step.best}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function EarliestFinishLandAndWater() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Pick one land ride and one water ride. Whichever goes first ends at its own finish time; the second ride starts at the later of that moment and its opening time.</p>
    <p>Trying both orders for every pair covers every schedule, so the smallest finish among them is the answer.</p>
  </>} />
}
