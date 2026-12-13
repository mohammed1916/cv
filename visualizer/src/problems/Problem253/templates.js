// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted-sweep heap method: order the intervals by start, then keep a min-heap of the end times of the resources still in use.

const SIMILAR = [
  { number: 252, title: 'Meeting Rooms', relation: 'variation_of', pattern: 'the same overlap test, but only asks whether any two intervals collide' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort by end or start, then greedily keep or drop intervals that collide' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort by start, then compare each interval with the last one kept' },
];

const CODE = `import heapq

def min_meeting_rooms(intervals):
    intervals.sort(key=lambda interval: interval[0])
    rooms = []
    for start, end in intervals:
        if rooms and rooms[0] <= start:
            heapq.heappop(rooms)
        heapq.heappush(rooms, end)
    return len(rooms)
`;

export const template = {
  category: 'Heap',
  pattern: 'Sorted sweep with a min-heap of end times',
  templateName: 'sorted-sweep-min-heap',
  title: 'Meeting rooms II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count versus assign', text: 'When the answer must name which resource each interval uses, keep a room id with each end time so the freed id can be reused.' },
    { name: 'Touching intervals', text: 'Decide whether an interval that ends exactly when another starts may share a resource; the comparison in the pop test changes with that rule.' },
    { name: 'Other resource counts', text: 'Replace the meeting pairs with events (start +1, end -1) and take the running maximum when only the peak count is needed.' },
  ],
  patterns: [
    { name: 'Sort then sweep', text: 'Sorting by start makes each interval see only the resources that were opened before it, so one forward pass is enough.' },
    { name: 'Heap as earliest release', text: 'The heap root is the resource that frees soonest, so one comparison decides whether it can be reused.' },
    { name: 'Heap size is the answer', text: 'Every interval either pops one entry and pushes one back or pushes a new entry, so the final heap size is the number of resources opened.' },
  ],
};
