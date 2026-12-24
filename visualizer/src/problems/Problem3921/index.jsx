import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ScoreboardView from './ScoreboardView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3921',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of 1 to 30 tokens from 0, 1, 2, 3, 4, 6, WD, NB, W',
  url: 'https://leetcode.com/problems/score-validator/',
  complexity: 'O(n) time and O(1) extra space for n tokens. The visualization caps the event list at 30 tokens.',
  question: "Process a list of cricket-style event tokens, adding runs and extras to the score, and stop when the tenth wicket falls.",
  approaches: [
    { name: "Single pass with early stop", intuition: "Read the tokens in order, accumulate the score, and halt on the tenth wicket.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed innings', input: '["1", "2", "W", "WD", "4", "6", "W", "NB"]' },
    { label: 'Ten down', input: '["6", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "4"]' },
    { label: 'Single ball', input: '["1"]' },
    { label: 'Equal dot balls', input: '["0","0","0"]' },
    { label: 'Thirty tokens with extras', input: '["6","W","WD","NB","0","1","2","3","4","W","6","W","WD","NB","0","1","2","3","4","W","6","W","WD","NB","0","1","2","3","4","W"]' },
    { label: 'Long run: 30 tokens', input: '["WD","WD","6","4","2","6","3","W","1","2","3","WD","3","4","3","W","0","0","0","2","W","6","1","W","4","1","4","6","1","6"]' },
  ],
}

const renderTrace = ({ run, step }) => <ScoreboardView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function Problem3921Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} template={template} edgeCases={edgeCases}
      renderVisual={renderTrace}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
