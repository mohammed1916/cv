// Reusable template: stable partition of a sequence by a predicate. Problem 3992 is this template
// with is_front = (letter == y): the letters that match go ahead of the rest, in their original order.
const code = `def stable_partition(items, is_front):
    if not items:
        return []
    front = []
    back = []
    for item in items:
        if is_front(item):
            front.append(item)
        else:
            back.append(item)
    return front + back
`

export const template = {
  category: 'Arrays',
  pattern: 'Stable partition',
  templateName: 'stable-partition-by-predicate',
  title: 'Stable partition by a predicate',
  similarProblems: [
    { number: 283, title: 'Move Zeroes', relation: 'variation_of', pattern: 'Stable partition: non-zero values keep their order and zeros move to the end.' },
    { number: 75, title: 'Sort Colors', relation: 'similar_to', pattern: 'Three-way partition of values into groups; the Dutch national flag variant is the in-place form.' },
    { number: 905, title: 'Sort Array By Parity', relation: 'similar_to', pattern: 'Stable partition by one predicate: even numbers first.' },
  ],
  code,
  commonChanges: [
    { name: 'The predicate', text: 'Replace is_front with the condition that moves an item ahead, such as item == y, item % 2 == 0, or item != 0.' },
    { name: 'Stability', text: 'Keep the two lists when the statement wants the original relative order. Use the in-place swap form only when order inside each group does not matter.' },
    { name: 'Output type', text: 'For strings, join the list with the empty string. For arrays, return the list itself.' },
    { name: 'Input source', text: 'If the input is a string, iterate over its characters; the template works on any iterable of items.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'One pass with for item in items: the body decides which of the two groups receives the item. Each item is visited exactly once, so the time is O(n).' },
    { name: 'Recursive call', text: 'Describe the same pass recursively: partition(items, i) looks at items[i], appends it to the front or back group, and calls partition(items, i + 1). The base case is i == len(items), which returns the two groups. Concatenate front and back at the top level. Recursion depth is n, so an iterative loop is safer in Python for long inputs.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'In the recursive form, recurse with i + 1 only after checking i < len(items). When a neighbour is needed, check i + 1 < len(items) before reading items[i + 1], and i - 1 >= 0 before reading items[i - 1]. Off-by-one errors usually come from skipping these checks.' },
    { name: 'Null checks', text: 'Return an empty list when items is None or has length 0 (if not items covers both). Do this before any loop so no index is read from an empty input.' },
    { name: 'Fallback', text: 'If no item matches the predicate, front stays empty and the result is back, which is the original order. If every item matches, back stays empty and the result is front. Both cases still need the same return statement.' },
  ],
}
