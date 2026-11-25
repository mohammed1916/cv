import { Stack3D } from '../../components/viz3d';
import StackOperationView from '../../components/shared/StackOperationView';

// Unique scene for Problem 155: the value stack beside the minimum stack, the values
// popped into variables, and the value returned by the current operation.
// It reads only the step it is given.
export default function MinStackScene({ run, step }) {
  const returned = step.returned !== null && step.returned !== undefined
  const label = step.op === 'getMin' ? 'getMin() returns' : step.op === 'top' ? 'top() returns' : step.phase === 'push_min' || step.phase === 'push_done' ? 'minimum stored' : 'operation'
  return <div className="ms-scene">
    <div className="ms-stacks">
      <StackOperationView label="stack" items={step.stack} popped={step.popped} />
      <Stack3D label="min_stack" items={step.minStack} topBadge="min" highlightIndex={step.minStack.length - 1} />
    </div>
    <div className="ms-return" aria-live="polite">
      <span>{label}</span>
      <strong>{returned ? step.returned : step.minVal !== null && step.minVal !== undefined ? step.minVal : '—'}</strong>
      <small>{step.phase === 'done' ? `${run.input.length} operations applied` : `operation ${step.opIndex === null ? '—' : step.opIndex + 1} of ${run.input.length}`}</small>
    </div>
    <style>{`
      .ms-scene{display:flex;flex-direction:column;gap:12px}
      .ms-stacks{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
      .ms-return{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px;border-radius:6px;border:1px solid var(--border);background:var(--surface)}
      .ms-return span{font-size:12px}
      .ms-return strong{font-size:20px}
      .ms-return small{font-size:11px;color:var(--text-muted)}
      @media (max-width: 560px){.ms-stacks{grid-template-columns:1fr}}
    `}</style>
  </div>
}
