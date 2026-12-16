import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { EXAMPLES } from './learningSteps.js'

const definition = {
  number: '1614',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Expression text',
  url: 'https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/',
  complexity: 'O(n) time and O(1) space: one scan with a single depth counter.',
  question: "Find the maximum nesting depth of a parentheses string.",
  approaches: [
    { name: "Depth counter", intuition: "Add one at each open bracket and subtract at each close bracket, tracking the peak.", time: "O(n)", space: "O(1)" },
  ],
  examples: EXAMPLES,
}

export default function NestingDepth() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
    const { expr, index, depth, best } = step.snapshot
    return <>
      <div role="img" aria-label="Expression characters" style={{ display: 'flex', gap: 3, flexWrap: 'wrap', fontFamily: 'monospace' }}>
        {[...expr].map((ch, i) => <span key={i} style={{
          padding: '4px 6px', color: 'var(--text)', border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
          background: i === index ? 'var(--surface2)' : 'transparent',
        }}>{ch}</span>)}
      </div>
      <p style={{ color: 'var(--text)' }}>Current depth: <strong>{depth}</strong> · Best depth so far: <strong>{best}</strong></p>
      <div aria-label="Depth bar" style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 90 }}>
        {Array.from({ length: best }, (_, k) => <div key={k} style={{
          width: 28, height: (k + 1) * 24, background: k < depth ? 'color-mix(in srgb, var(--success) 35%, transparent)' : 'var(--surface2)', border: '1px solid var(--border)',
        }} />)}
      </div>
    </>
  }} renderReasoning={() => <>
    <p><strong>Depth is a running count:</strong> an opening parenthesis adds one level and a closing parenthesis removes one.</p>
    <p><strong>Record the peak:</strong> only the largest value reached while scanning matters, so every opening updates the best value.</p>
  </>} />
}
