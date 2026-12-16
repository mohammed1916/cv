// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a design of a class with a heap and a map: keep tasks by priority, and update or remove by task id.

export const template = {
  category: 'Design',
  pattern: 'Heap with lazy deletion',
  templateName: 'heap-task-manager',
  title: 'Design task manager',
  similarProblems: [
    { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a map plus an ordering structure' },
    { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'a heap for the current extreme' },
  ],
  code: `import heapq

class TaskManager:
    def __init__(self):
        self.owner = {}
        self.priority = {}
        self.heap = []

    def add(self, user, task, priority):
        self.owner[task] = user
        self.priority[task] = priority
        heapq.heappush(self.heap, (-priority, -task))

    def remove(self, task):
        self.owner.pop(task, None)
        self.priority.pop(task, None)

    def top(self):
        # lazy deletion: skip heap entries that no longer match the current priority
        while self.heap:
            neg_p, neg_t = self.heap[0]
            task = -neg_t
            if task in self.priority and self.priority[task] == -neg_p:
                return task
            heapq.heappop(self.heap)
        return -1
`,
  commonChanges: [
    { name: 'Tie rule', text: 'Change the second key in the heap tuple when ties go to another task.' },
  ],
  patterns: [
    { name: 'Lazy deletion', text: 'Stale heap entries are skipped when they reach the top.' },
  ],
};
