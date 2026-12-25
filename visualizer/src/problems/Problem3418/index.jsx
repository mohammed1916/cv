import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Top-left', description: 'The top-left coin starts the robot, and a robber there may be neutralized.' },
    { id: 'cell', label: 'Cell', description: 'Take the coin, or neutralize a robber, from the best state above or to the left.' },
    { id: 'done', label: 'Complete', description: 'Report the largest money at the bottom-right.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Coins grid (JSON object with coins rows of integers from -10 to 10, up to 5 by 5)',
  url: 'https://leetcode.com/problems/maximum-amount-of-money-robot-can-earn/',
  complexity: 'O(m * n) time with three states per cell. The visualization caps the grid at 5 by 5.',
  question: "Move a robot from corner to corner of a grid picking up coins, where some cells hold robbers it may neutralize.",
  approaches: [
    { name: "Three-state DP", intuition: "Store the best total per cell for each count of neutralizations used so far.", time: "O(m n)", space: "O(m n)" },
  ],
  examples: [
    { label: 'Official', input: '{"coins":[[0,1,-1],[1,-2,3],[2,-3,4]]}' },
    { label: 'All positive', input: '{"coins":[[10,10,10],[10,10,10]]}' },
    { label: 'Single cell', input: '{"coins":[[-10]]}' },
    { label: 'Zero coins tie', input: '{"coins":[[0,0],[0,0]]}' },
    { label: 'Extreme coins', input: '{"coins":[[10,-10,10,-10,10],[10,-10,10,-10,10],[10,-10,10,-10,10],[10,-10,10,-10,10],[10,-10,10,-10,10]]}' },
    { label: 'Long run: 5 by 5', input: '{"coins":[[8,9,8,1,-1],[2,1,0,-3,9],[-1,4,-4,3,8],[7,3,2,-10,3],[-6,-5,10,4,2]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <MatrixGrid matrix={run.coins} label="Coins (negative = robber)" activeCell={{ row: step.row, col: step.col }} />
    <MatrixGrid matrix={step.table} label="Best money for the cell over all robber states (· = not yet)" activeCell={{ row: step.row, col: step.col }} />
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RobotMoney() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The robot moves right or down. A negative coin is a robber that takes money, unless the robot spends a neutralizer on it; there are at most two neutralizers.</p>
    <p>Each cell keeps the best money for having used zero, one or two neutralizers, so the final answer is the best of those three states.</p>
  </>} />
}
