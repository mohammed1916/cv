// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: merge intervals and count gaps. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 56, title: "Merge Intervals", relation: "similar_to", pattern: "merge sorted intervals" },
  { number: 252, title: "Meeting Rooms", relation: "similar_to", pattern: "overlap check on sorted intervals" },
];

const CODE = "def count_days(days, meetings):\n    covered = 0\n    cur_start = cur_end = None\n    for s, e in sorted(meetings):\n        if cur_start is None:\n            cur_start, cur_end = s, e\n        elif s > cur_end:\n            covered += cur_end - cur_start + 1\n            cur_start, cur_end = s, e\n        else:\n            cur_end = max(cur_end, e)\n    covered += cur_end - cur_start + 1\n    return days - covered\n";

export const template = {
  category: "Sorting",
  pattern: "Merge intervals and count gaps",
  templateName: "merge-intervals-gaps",
  title: "Count Days Without Meetings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Meetings", text: "Each meeting is an interval of days." },
    { name: "Free days", text: "Days not covered by any meeting count." },
    { name: "Overlap", text: "Overlapping meetings cover the union." },
  ],
  patterns: [
    { name: "Sort by start", text: "Sorted starts give a single sweep." },
    { name: "Count uncovered", text: "Subtract merged coverage from the total days." },
  ],
};
