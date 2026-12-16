import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/customers-never-order.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CustomersWhoNeverOrderScene from './CustomersWhoNeverOrderScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '183',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tables as JSON: customers and orders',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ customers: example.customers, orders: example.orders }),
  })),
  complexity: 'Time is O(C + O) with a set of ordered customer ids (C customers, O orders). Space is O(O). The walkthrough shows the nested-row view, which is O(C × O) in its simplest form.',
  question: 'Given a Customers table and an Orders table, list the names of customers who never placed an order.',
  intuition: 'Attach each customer to any matching orders. A customer with no match keeps an empty order side, and the IS NULL filter keeps exactly those customers.',
  approaches: [
    { name: 'Left join with an IS NULL filter', intuition: 'Attach each customer to its orders. A customer with no matching order gets a NULL order side, and the filter keeps only those rows.', time: 'O(C × O) rows in the naive join', space: 'O(C + O)' },
    { name: 'Set of ordered customer ids', intuition: 'Collect customerId values from Orders once, then keep customers whose id is not in that set.', time: 'O(C + O)', space: 'O(O)' },
  ],
}

function CustomersWhoNeverOrderVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CustomersWhoNeverOrderScene run={run} step={step} />} />
}

export default withProblemStory(CustomersWhoNeverOrderVisualizer, storyGuide);
