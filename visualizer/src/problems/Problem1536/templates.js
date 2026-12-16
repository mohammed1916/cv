// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Earliest fitting row, then bubble it up.
const CODE = `def min_swaps(grid):
    n = len(grid)
    zeros = []
    for row in grid:
        count = 0
        for value in reversed(row):
            if value != 0:
                break
            count += 1
        zeros.append(count)           # trailing zeros of each row
    swaps = 0
    for i in range(n):
        need = n - 1 - i              # row i needs at least this many trailing zeros
        k = i
        while k < n and zeros[k] < need:
            k += 1
        if k == n:
            return -1
        while k > i:                  # bring row k up to position i by adjacent swaps
            zeros[k], zeros[k - 1] = zeros[k - 1], zeros[k]
            k -= 1
            swaps += 1
    return swaps
`;

export const template = {
  category: 'Greedy',
  pattern: 'Earliest fitting row, then bubble it up',
  templateName: 'greedy-bubble-to-slot',
  title: 'Fewest adjacent swaps to meet a staircase of zeros',
  similarProblems: [
    { number: 2340, title: 'Minimum Adjacent Swaps to Make a Valid Array', relation: 'similar_to', pattern: 'fixed target positions reached by adjacent swaps' },
    { number: 1505, title: 'Minimum Possible Integer After at Most K Adjacent Swaps On Digits', relation: 'general_pattern', pattern: 'bring a chosen item forward and count the distance' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Requirement per slot', text: 'Change the need for each slot, such as a minimum value rather than a count of zeros.' },
    { name: 'Cost of a move', text: 'If moves cost more than one, count the distance moved instead of adding one per swap.' },
    { name: 'Impossible case', text: 'Return the sentinel when no row can fill a slot, as the greedy then has no valid choice.' },
  ],
  patterns: [
    { name: 'Fill from the top', text: 'Solve the slots in order, so earlier decisions never need to change.' },
    { name: 'Earliest fit is optimal', text: 'Taking the nearest row that works keeps the remaining rows as flexible as possible.' },
    { name: 'Adjacent moves', text: 'Moving a row one step at a time costs one swap per step, so the total is the sum of distances.' },
  ],
};
