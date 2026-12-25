import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2129',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Title of words separated by single spaces',
  url: 'https://leetcode.com/problems/capitalize-the-title/',
  complexity: 'O(n) time over the characters of the title.',
  question: "Capitalise the title of a sentence: short words become lowercase, and longer words get an uppercase first letter.",
  approaches: [
    { name: "Per-word transform", intuition: "Check each word's length and rewrite its letters in one pass.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed lengths', input: 'river BEND on a hill' },
    { label: 'Short only', input: 'Go to IT' }, { label: "Single word", input: "Go" }, { label: "Equal length words", input: "aa bb cc" }, { label: "Largest title", input: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" }, { label: "Long run: 100 characters", input: "pZoQVoE rPYAZ VksUb vOsngisFB EftZIIt uEAjWMgrn uLEWLouqf dksZy TncWl TPYI dih UMxGo pMcHLB" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => (
        <>
          <RecordStateTable label="Words" columns={['word', 'length', 'rule', 'result']} rows={step.rows} activeRow={step.i} />
          <p>Title so far: {step.built}</p>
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

export default function Problem2129Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Check each word's length and rewrite its letters in one pass."}</p>}
    />
  );
}
