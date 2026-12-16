// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "from itertools import combinations\n\ndef pizza_costs(toppings):\n    names = sorted(toppings[\"topping_name\"])\n    cost = dict(zip(toppings[\"topping_name\"], toppings[\"cost\"]))\n    rows = []\n    for trio in combinations(names, 3):\n        pizza = \",\".join(trio)\n        total = sum(cost[name] for name in trio)\n        rows.append({\"pizza\": pizza, \"total_cost\": total})\n    return sorted(rows, key=lambda r: (-r[\"total_cost\"], r[\"pizza\"]))\n";

export const template = {
  category: 'Enumeration',
  pattern: 'Three-way combination of sorted names',
  templateName: 'topping-combinations',
  title: "Pizza Toppings Cost Analysis",
  similarProblems: [
    { number: 77, title: 'Combinations', relation: 'similar_to', pattern: 'choose a fixed number of items from a list' },
    { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'enumerate every choice of items' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Pizza size', text: 'Choosing a different number of toppings changes how many joins or loop levels are needed.' },
    { name: 'Order rule', text: 'Requiring alphabetical order avoids counting the same pizza twice.' },
  ],
  patterns: [
    { name: 'Enumerate combinations', text: 'Try every set of three distinct toppings in name order.' },
    { name: 'Add and sort', text: 'Sum the three costs, then order pizzas by cost descending and name ascending.' },
  ],
};
