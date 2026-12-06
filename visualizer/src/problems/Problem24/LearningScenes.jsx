// Guided story scenes for Swap Nodes in Pairs. Every picture is read from the same trace frames the solver produces.
import { buildTrace, code, parseInput } from './algorithm.js'

// Our own sample, not a copy of any statement example. Odd length, so the final node stays unpaired.
export const SAMPLE_INPUT = '[4,7,2,9,6]'

// One scene per trace frame, in run order, with the pseudocode line it illustrates.
export function sceneFrames(input = SAMPLE_INPUT) {
  const { frames } = buildTrace(parseInput(input))
  return frames.map((frame, index) => ({ index, line: frame.activeLine, code: code[frame.activeLine - 1], frame }))
}

const POINTER_NAMES = ['prev', 'first', 'second']

export default function LearningScenes({ step }) {
  const pointers = { prev: step.prev, first: step.first, second: step.second }
  const labelsFor = id => POINTER_NAMES.filter(name => pointers[name] === id)
  const describe = name => (pointers[name] === null || pointers[name] === undefined ? 'unset' : pointers[name] === 'dummy' ? 'dummy' : `node ${step.chain.find(n => n.id === pointers[name])?.val ?? step.detached.find(n => n.id === pointers[name])?.val}`)

  return <div className="snpl-scene">
    <p className="snpl-code"><code>{code[step.activeLine - 1]?.trim()}</code></p>
    {step.why && <p className="snpl-why">{step.why}</p>}
    <section aria-label="Chain from dummy">
      <ol className="snpl-chain">
        {step.chain.map(node => {
          const labels = labelsFor(node.id)
          return <li key={node.id} className={`snpl-node${labels.length ? ' snpl-node--pointed' : ''}`}>
            <span className="snpl-tags">{labels.map(name => <em key={name}>{name}</em>)}</span>
            <strong>{node.id === 'dummy' ? 'dummy' : node.val}</strong>
          </li>
        })}
        <li className="snpl-null">null</li>
      </ol>
    </section>
    {step.detached.length > 0 && <section aria-label="Held only by a pointer">
      <p className="snpl-note">Held only by a pointer while the links change:</p>
      <ul className="snpl-chain">
        {step.detached.map(node => <li key={node.id} className="snpl-node snpl-node--detached">
          <span className="snpl-tags">{labelsFor(node.id).map(name => <em key={name}>{name}</em>)}</span>
          <strong>{node.val}</strong>
        </li>)}
      </ul>
    </section>}
    <p className="snpl-pointers">prev = {describe('prev')} · first = {describe('first')} · second = {describe('second')}</p>
    <style>{`
      .snpl-scene{display:flex;flex-direction:column;gap:10px}
      .snpl-code{margin:0;font-size:13px}
      .snpl-why{margin:0;font-size:13px}
      .snpl-note{margin:0 0 4px;font-size:12px}
      .snpl-chain{display:flex;flex-wrap:wrap;align-items:flex-end;gap:6px;list-style:none;margin:0;padding:0}
      .snpl-node{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .snpl-node strong{font-size:14px}
      .snpl-node--pointed{border-color:#0ea5e9;background:#dbeafe;color:#0f172a}
      .snpl-node--detached{border-style:dashed;border-color:#f59e0b;background:#fef3c7;color:#0f172a}
      .snpl-tags{display:flex;gap:2px;min-height:14px}
      .snpl-tags em{font-size:10px;font-style:normal;font-weight:700;color:#1e40af}
      .snpl-null{padding:6px 8px;font-size:12px;color:var(--text-muted)}
      .snpl-pointers{margin:0;font-size:12px;font-family:monospace}
    `}</style>
  </div>
}
