import { TracedHeap, heapView } from '../../components/shared/heapModel.js'
export function parseInput(text) {
  const courses = JSON.parse(text)
  if (!Array.isArray(courses) || courses.length < 1 || courses.length > 200) throw new Error('Enter a JSON array of 1–200 [duration, lastDay] pairs.')
  if (courses.some(c => !Array.isArray(c) || c.length !== 2 || !Number.isInteger(c[0]) || !Number.isInteger(c[1]) || c[0] < 1 || c[1] < 1 || c[0] > 10000 || c[1] > 10000000)) throw new Error('Each course needs an integer duration 1–10,000 and a last day 1–10,000,000.')
  return courses
}

// Process courses by deadline. Keep a max-heap of durations taken; when a deadline breaks,
// drop the longest course taken so far (it frees the most time at no cost to the count).
export function buildTrace(courses) {
  const sorted = courses.map(([duration, last], index) => ({ duration, last, index })).sort((a, b) => a.last - b.last || a.index - b.index)
  let time = 0
  const taken = []
  const heap = new TracedHeap((a, b) => b - a, { order: 'max' })
  const hv = () => heapView(heap, { title: 'Max-heap of taken durations (root = longest, the one to drop)' }).heap
  const frames = [{ phase: 'start', time, taken: [], course: null, heapState: hv(), activeLine: L('sort the courses'), pythonLine: 6, message: 'Process courses in order of their last day.', why: 'Taking courses in order of their last day means each new course is checked against the latest deadline so far, so an early drop can free time for later courses.' }]
  for (const course of sorted) {
    time += course.duration
    taken.push(course)
    heap.push(course.duration)
    frames.push({ phase: 'take', time, taken: taken.map(c => c.duration), course, heapState: hv(), activeLine: L('add duration to time'), pythonLine: 7, message: `Take [${course.duration}, ${course.last}]; finish time ${time}.`, why: `Add duration ${course.duration} to the running finish time, which is now ${time}. The course is taken for now so the deadline check below can judge it.`, compare: { left: { label: 'finish time', value: time }, right: { label: 'last day', value: course.last }, op: time > course.last ? '>' : '<=', verdict: time > course.last ? 'The deadline is missed, so the longest taken course must go.' : 'The deadline still holds, so the course stays.' } })
    if (time > course.last) {
      let longest = 0
      for (let i = 1; i < taken.length; i++) if (taken[i].duration > taken[longest].duration) longest = i
      const dropped = taken.splice(longest, 1)[0]
      heap.pop()
      time -= dropped.duration
      frames.push({ phase: 'drop', time, taken: taken.map(c => c.duration), course: dropped, heapState: hv(), activeLine: L('pop the longest'), pythonLine: 10, message: `Past its deadline. Drop the longest course taken so far, duration ${dropped.duration}; time ${time}.`, why: `Dropping the longest taken course (duration ${dropped.duration}) removes the most time at no cost to the count, so the finish time falls back to ${time}.` })
    }
  }
  const result = taken.length
  frames.push({ phase: 'done', time, taken: taken.map(c => c.duration), course: null, result, heapState: hv(), activeLine: L('return the number'), pythonLine: 11, message: `Maximum courses: ${result}.`, why: `The loop stops here because every course in deadline order has been processed. ${result} courses remain in the schedule.` })
  return { input: courses, result, frames }
}

export const code = `courses.sort((a, b) => a.last - b.last) // sort the courses by last day
let time = 0
const taken = new MaxHeap() // max-heap of the durations taken
for (const [duration, lastDay] of courses) {
  time += duration // add duration to time
  taken.push(duration)
  if (time > lastDay) time -= taken.pop() // pop the longest duration and drop it
}
return taken.size // return the number of durations left`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `import heapq

def schedule_course(courses):
    time = 0
    heap = []
    for duration, last in sorted(courses, key=lambda c: c[1]):
        time += duration
        heapq.heappush(heap, -duration)
        if time > last:
            time += heapq.heappop(heap)
    return len(heap)`
