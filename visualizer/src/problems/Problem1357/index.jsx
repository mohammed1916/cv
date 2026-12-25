import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, pythonLineMap, examples } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  question: "Apply a discount to every nth customer's bill in a shop checkout.",
  approaches: [
    { name: "Order counter", intuition: "Count orders and apply the discount when the count reaches n.", time: "O(|products|) per bill", space: "O(P)" },
  ],
  phases: [
    { id: 'setup', label: 'Setup', description: 'Store the price table and start the customer counter.' },
    { id: 'bill', label: 'Bill', description: 'Price each order and apply the discount on every nth customer.' },
    { id: 'done', label: 'Result', description: 'All bills are computed.' },
  ],
  parse: parseInput, build: buildTrace, code, python, pythonLineMap,
  inputLabel: 'Cashier (JSON object with n, discount, products, prices, orders)',
  url: 'https://leetcode.com/problems/apply-discount-every-n-orders/',
  complexity: 'O(P) setup and O(|product|) per bill for P products. The visualization caps orders at 50.',
  examples,
}

export default function ApplyDiscountEveryNOrders() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />}
    renderVisual={({ run, step }) => <>
      <IndexedSequence label="Customers in order" length={run.input.orders.length} active={step.k}
        valueAt={i => (step.bills[i] !== undefined ? step.bills[i] : '...')}
        roleAt={i => (i < step.bills.length ? 'billed' : '')} />
      <RecordStateTable label="Discount schedule" columns={['customer', 'items', 'every nth?', 'bill']}
        activeRow={step.k}
        rows={run.input.orders.map((order, i) => ({
          customer: i + 1,
          items: order.product.map((p, j) => `${p}×${order.amount[j]}`).join(', '),
          'every nth?': (i + 1) % run.input.n === 0 ? `yes, ${run.input.discount}% off` : 'no',
          bill: i < step.bills.length ? step.bills[i] : '—',
        }))} />
      <dl>
        <dt>Customer count</dt><dd>{step.count}</dd>
        <dt>Subtotal</dt><dd>{step.subtotal ?? '-'}</dd>
      </dl>
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>} />
}
