import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import RecordStateTable from '../../components/shared/RecordStateTable'
import * as model from './algorithm'

const definition = {
  question: "Given two objects, return a deep merge where nested objects are merged and other values from the second object win.",
  approaches: [
    { name: "Recursive merge", intuition: "Walk both objects by key, merging nested objects and taking the second value otherwise.", time: "O(keys)", space: "O(depth)" },
  ],
  phases: model.PHASES, parse: model.parseInput, build: model.buildTrace, code: model.code, python: model.python,
  inputLabel: model.INPUT_LABEL, url: model.URL, complexity: model.COMPLEXITY, examples: model.EXAMPLES,
}

const ORIGIN = { start: 'start', arrays: 'both arrays: by index', objects: 'both objects: by key', a: 'kept from a', b: 'taken from b', done: 'done' }

const renderVisual = ({ run, step }) => {
      // Every decision frame is one row, so the table reads top to bottom as the merge walks the values.
      const rows = run.frames.filter(f => f.state?.path !== undefined).map(f => ({ path: f.state.path, origin: ORIGIN[f.state.origin] ?? f.state.origin }))
      const current = rows.findIndex(r => r.path === step.state?.path && r.origin === ORIGIN[step.state?.origin])
      return <>
        <RecordStateTable label="Merge decisions" columns={['path', 'origin']} rows={rows} activeRow={current} />
        {step.phase === 'done' && <pre style={{ color: 'var(--text)', whiteSpace: 'pre-wrap' }}>{JSON.stringify(run.result)}</pre>}
      </>
    }

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ProblemVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>{model.WHY.map((text, i) => <p key={i}>{text}</p>)}</>} />
}
