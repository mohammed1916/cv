import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2140',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Questions as a JSON array of [points, brainpower]',
  url: 'https://leetcode.com/problems/solving-questions-with-brainpower/',
  complexity: 'O(n) time and O(n) space for the best-from-here table.',
  question: "Choose questions to maximise points, where solving a question forces you to skip a fixed number of following questions.",
  approaches: [
    { name: "Suffix dynamic programming", intuition: "The best score from question i is the larger of skipping it or taking its points and jumping past the skipped questions.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Skip to save a big one', input: '[[5,1],[1,1],[9,2]]' },
    { label: 'Chain of small ones', input: '[[1,1],[2,0],[3,1],[4,0]]' },
    { label: 'Single question', input: '[[7,0]]' },
    { label: 'Equal questions', input: '[[4,1],[4,1]]' },
    { label: 'Largest points', input: '[[100000,0],[100000,30]]' },
    { label: 'Long run: 12 questions', input: '[[3,2],[9,0],[4,1],[7,3],[2,0],[8,1],[6,2],[5,0],[10,4],[1,0],[4,2],[9,1]]' },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Best points from question i onward (filled right to left)" length={run.input.questions.length + 1} valueAt={i => step.best[i]} active={step.i} roleAt={i => (i === step.next ? 'solve jumps here' : i === step.i + 1 && step.i < run.input.questions.length ? 'skip goes here' : '')} />
          <p>{step.choice ? `Best choice here: ${step.choice}` : ''}</p>
        </>
      )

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

export default function Problem2140Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"The best score from question i is the larger of skipping it or taking its points and jumping past the skipped questions."}</p>}
    />
  );
}
