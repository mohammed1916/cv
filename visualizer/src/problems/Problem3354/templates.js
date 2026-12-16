// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a try-both-directions simulation: from each zero start, move left or right and count the moves that leave every value at zero.

export const template = {
  category: 'Simulation',
  pattern: 'Try each start and direction',
  templateName: 'zero-walk-simulation',
  title: 'Make array elements equal to zero',
  similarProblems: [
    { number: 1450, title: 'Number of Students Doing Homework at a Given Time', relation: 'similar_to', pattern: 'simulate a position over time' },
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a scan over positions' },
  ],
  code: `def count_valid_moves(nums):
    count = 0
    for start, value in enumerate(nums):
        if value != 0:
            continue
        for direction in (1, -1):
            arr = nums[:]
            pos = start
            d = direction
            while 0 <= pos < len(arr):
                if arr[pos] == 0:
                    pos += d
                else:
                    arr[pos] -= 1
                    d = -d
                    pos += d
            if all(v == 0 for v in arr):
                count += 1
    return count
`,
  commonChanges: [
    { name: 'Step rule', text: 'Change how the value changes at each step; the trial over starts stays.' },
  ],
  patterns: [
    { name: 'Try each start', text: 'Simulate from every valid start and count the ones that succeed.' },
  ],
};
