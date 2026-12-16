// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def max_free_time(eventTime, startTime, endTime, k):\n    n = len(startTime)\n    gaps = []\n    previous = 0\n    for i in range(n):\n        gaps.append(startTime[i] - previous)\n        previous = endTime[i]\n    gaps.append(eventTime - previous)\n\n    best = max(gaps)\n    for l in range(n):\n        for r in range(l, n):\n            if r - l + 1 > k:\n                break\n            total = sum(gaps[l:r + 2])\n            best = max(best, total)\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Bit Manipulation",
  templateName: "reschedule-meetings-for-maximum-free-time-i",
  title: "Reschedule Meetings for Maximum Free Time I",
  similarProblems: [
    { number: 3440, title: 'Reschedule Meetings for Maximum Free Time II', relation: 'similar_to', pattern: 'same gap merging with a moved meeting' },
    { number: 643, title: 'Maximum Average Subarray I', relation: 'similar_to', pattern: 'fixed-size window over an array' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Meeting can move anywhere', text: 'If a meeting may be placed in any gap, also check whether it fits the largest other gap.' },
    { name: 'Window size', text: 'Moving k meetings merges k + 1 gaps; change k and the window size changes.' },
    { name: 'Edge gaps', text: 'The gap before the first meeting and after the last meeting count as gaps.' },
  ],
  patterns: [{ name: 'Core idea', text: "Moving a run of consecutive meetings merges the free gaps around them, so the best choice is the largest sum of k+1 neighbouring gaps." }],
};
