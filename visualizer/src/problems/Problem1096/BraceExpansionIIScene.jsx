import RecursiveCallTree from '../../components/shared/RecursiveCallTree'
import CartesianExpansion from '../../components/shared/CartesianExpansion'

const display = word => (word === '' ? 'ε' : word)
const setText = values => (values.length ? `{${values.map(display).join(', ')}}` : '∅')

// Unique scene for Problem 1096: the recursive parse-call tree plus the Cartesian product of adjacent operands.
// It reads only the frame it is given (the call nodes are copied into every frame).
export default function BraceExpansionIIScene({ run, step }) {
  const snap = step.snapshot
  return <div className="be-scene">
    <section aria-label="Recursive parse calls">
      <h4>Recursive parse calls</h4>
      <RecursiveCallTree
        nodes={snap.calls}
        activeNodeId={snap.activeCallId}
        getTitle={node => `parse(${node.start})`}
        getSubtitle={node => `"${run.input.slice(node.start)}"`}
        getState={node => [
          { label: 'OR · union', values: node.union },
          { label: 'AND · product', values: node.product },
        ]}
        getReturnValue={node => node.returnValue ?? []}
        emptyLabel="Step forward to create the first parse(0) call."
      />
    </section>
    <section aria-label="Cartesian product of adjacent operands">
      <h4>Adjacent operands (AND)</h4>
      <CartesianExpansion
        left={snap.leftSet ?? []}
        right={snap.rightSet ?? []}
        result={snap.resultSet ?? []}
        leftTitle="Prefixes so far"
        rightTitle="Current operand choices"
        resultTitle="New prefixes"
        leftItemName="prefix"
        rightItemName="choice"
        resultItemName="prefix"
        operationLabel="append"
        combine={(prefix, choice) => prefix + choice}
        emptyLabel="The Cartesian expansion appears when a letter run or a nested group is concatenated."
      />
    </section>
    <p className="be-union">Union of finished alternatives in this call: <strong>{setText(snap.union)}</strong></p>
    <style>{`
      .be-scene{display:flex;flex-direction:column;gap:12px}
      .be-scene h4{margin:0 0 6px;font-size:12px}
      .be-union{margin:0;font-size:12px}
    `}</style>
  </div>
}
