// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an event simulation: two heaps track workers waiting to cross and workers on the bridge.

const SIMILAR = [
  { number: 621, title: 'Task Scheduler', relation: 'similar_to', pattern: 'simulate time with a heap of ready tasks' },
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'heap of end times, released as time advances' },
];

const CODE = `import heapq

def find_crossing_time(n, k, time):
    # time[i] = [right_to_left, pick_old, left_to_right, put_new]
    waiting_right, waiting_left = [], []     # heaps of (-efficiency, index)
    on_right, on_left = [], []               # heaps of (finish_time, index)
    for i in range(k):
        heapq.heappush(waiting_right, (-(time[i][0] + time[i][2]), i))
    t = 0
    done = 0
    while done < n:
        while on_right and on_right[0][0] <= t:
            _, w = heapq.heappop(on_right)
            heapq.heappush(waiting_right, (-(time[w][0] + time[w][2]), w))
        while on_left and on_left[0][0] <= t:
            _, w = heapq.heappop(on_left)
            heapq.heappush(waiting_left, (-(time[w][0] + time[w][2]), w))
        if waiting_left:
            _, w = heapq.heappop(waiting_left)
            t += time[w][2]
            heapq.heappush(on_right, (t + time[w][3], w))  # comes back for another box
        elif waiting_right and n > done:
            _, w = heapq.heappop(waiting_right)
            t += time[w][0]
            heapq.heappush(on_left, (t + time[w][1], w))
            done += 1
        else:
            t = min(on_left[0][0], on_right[0][0])
    return t
`;

export const template = {
  category: 'Heap',
  pattern: 'Event simulation with heaps',
  templateName: 'two-heap-event-simulation',
  title: 'Time to cross a bridge',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of workers', text: 'Change how many workers are in each waiting heap; the same events drive the simulation.' },
    { name: 'Priority key', text: 'Change the heap key, such as efficiency or index, to set which worker goes first.' },
  ],
  patterns: [
    { name: 'Simulate by events', text: 'Jump the clock to the next finish time instead of stepping one unit at a time.' },
    { name: 'Two sides, two heaps', text: 'Keep waiting and busy workers separately on each side of the bridge.' },
  ],
};
