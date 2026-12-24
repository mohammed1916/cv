import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import * as model from './algorithm'

const definition = {
  question: "Design a calculator object where operations can be chained, returning the object after each step.",
  approaches: [
    { name: "Return this from each method", intuition: "Each method changes the stored value and returns the calculator itself.", time: "O(1) per call", space: "O(1)" },
  ],
  phases: model.PHASES, parse: model.parseInput, build: model.buildTrace, code: model.code, python: model.python,
  inputLabel: model.INPUT_LABEL, url: model.URL, complexity: model.COMPLEXITY, examples: model.EXAMPLES,
}

const node = { padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', minWidth: 56, textAlign: 'center' }

const renderVisual = ({ run, step }) => {
      // Each method returns the same calculator, so the chain is one running value passed left to right.
      const ops = run.input.ops
      const applied = step.phase === 'done' || step.phase === 'step' ? ops.length : 0
      const failed = step.state?.error !== undefined
      return <section aria-label="Method chain" style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <div style={{ ...node, borderColor: 'var(--primary)' }}><small style={{ color: 'var(--text-muted)' }}>init</small><div>{run.input.init}</div></div>
          {ops.map(([name, arg], index) => {
            const done = index < applied && !(failed && index === ops.length - 1)
            return <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: done ? 1 : 0.5 }}>
              <span style={{ color: 'var(--text-muted)' }}>→</span>
              <div style={{ ...node, background: done ? 'var(--primary-glow)' : 'var(--surface)' }}><small>{name} {arg}</small></div>
            </div>
          })}
        </div>
        <p style={{ margin: 0, color: 'var(--text)' }}>
          {failed ? <>Stopped: <code>{step.state.error}</code></> : <>Running value: <code>{step.state?.value ?? run.input.init}</code></>}
        </p>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>Each method returns the calculator itself, so the next call starts from the value the last one left.</p>
      </section>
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
