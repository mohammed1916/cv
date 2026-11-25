import IndexedSequence from '../../components/shared/IndexedSequence'
import StackOperationView from '../../components/shared/StackOperationView'

// Unique scene for Problem 150: the token row, the operand stack and the operands being popped.
// It reads only the frame it is given, so seeking backward needs no history.
export default function EvalRPNScene({ run, step }) {
  const tokens = run.input
  const popped = [
    ...(step.b != null ? [{ name: 'b', value: step.b }] : []),
    ...(step.a != null ? [{ name: 'a', value: step.a }] : []),
  ]
  return <div className="rpn-scene">
    <IndexedSequence label="Tokens" length={tokens.length} valueAt={index => tokens[index]} active={step.ti}
      roleAt={index => (['+', '-', '*', '/'].includes(tokens[index]) ? 'operator' : '')} />
    <StackOperationView items={step.stack.map(String)} popped={popped} />
    {step.a != null && step.op && <div className="rpn-scene__expression" aria-label="Operation">
      <span>{step.a}</span><span>{step.op}</span><span>{step.b}</span>
      {step.value != null && <span>= {step.value}</span>}
    </div>}
    <style>{`
      .rpn-scene{display:flex;flex-direction:column;gap:12px}
      .rpn-scene__expression{display:flex;gap:10px;justify-content:center;align-items:center;padding:12px;border:1px solid #ef4444;border-radius:6px;font-size:16px;font-weight:700}
    `}</style>
  </div>
}
