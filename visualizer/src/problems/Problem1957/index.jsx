import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1957',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Lowercase string (e.g. aaaabbcc)',
  url: 'https://leetcode.com/problems/delete-characters-to-make-fancy-string/',
  complexity: 'O(n) time and O(n) space for the kept characters.',
  question: "Delete the fewest characters so that the string has no three equal characters in a row.",
  approaches: [
    { name: "Stack greedy", intuition: "Keep each character unless it would create three equal characters in a row.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Run of four', input: 'aaaabbcc' },
    { label: 'Mixed run', input: 'xxxyzzzz' },
    { label: 'Single letter', input: 'a' },
    { label: 'Equal letters', input: 'aaaa' },
    { label: 'Long run: 30 letters', input: 'kzingdmvatghebijcfqrufutefyjar' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <div aria-label="Input characters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {[...run.input.s].map((ch, i) => {
          const st = step.status[i]
          const current = i === step.i
          return <span key={i} style={{
            width: 34, height: 40, display: 'grid', placeItems: 'center', fontFamily: 'monospace', borderRadius: 6,
            border: current ? '2px solid var(--primary)' : '1px solid var(--border)',
            background: st === 'deleted' ? 'color-mix(in srgb, var(--danger, #dc2626) 16%, var(--surface2))' : st === 'kept' ? 'var(--surface2)' : 'var(--surface)',
            textDecoration: st === 'deleted' ? 'line-through' : 'none', opacity: st === undefined ? 0.5 : 1,
          }}>{ch}</span>
        })}
      </div>
      <p>Kept so far: <code>{step.out || '(empty)'}</code></p>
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

export default function Problem1957Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
