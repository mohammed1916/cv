import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import * as model from './algorithm'

const definition = {
  question: "Find the last index of a target value in a sorted array, returning -1 when it is absent.",
  approaches: [
    { name: "Binary search for the upper bound", intuition: "Find the first position past every value at most target, then step back one and check it matches.", time: "O(log n)", space: "O(1)" },
    { name: "Linear scan from the right", intuition: "Walk from the end and return the first match.", time: "O(n)", space: "O(1)" },
  ],
  phases: model.PHASES, parse: model.parseInput, build: model.buildTrace, code: model.code, python: model.python,
  inputLabel: model.INPUT_LABEL, url: model.URL, complexity: model.COMPLEXITY, examples: model.EXAMPLES,
}

const renderVisual = ({ run, step }) => {
      const { lo = 0, hi = run.input.arr.length, mid = -1 } = step.state || {}
      // Highlight the live window [lo, hi) and mark its ends so the narrowing is visible.
      const roleAt = index => {
        if (index === mid) return 'mid'
        if (index === lo && index === hi - 1) return 'lo and hi-1'
        if (index === lo) return 'lo'
        if (index === hi - 1) return 'hi-1'
        if (index >= lo && index < hi) return 'in range'
        return 'outside'
      }
      return <>
        <IndexedSequence label="Sorted array" length={run.input.arr.length} valueAt={index => run.input.arr[index]} active={mid} roleAt={roleAt} />
        <p style={{ color: 'var(--text)' }}>Search range is [{lo}, {hi}). Target {run.input.target}. Result: <code>{step.phase === 'done' ? run.result : 'not yet'}</code></p>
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
    renderReasoning={() => <>{model.WHY.map((text, index) => <p key={index}>{text}</p>)}</>} />
}
