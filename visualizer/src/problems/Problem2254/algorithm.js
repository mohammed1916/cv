// Problem 2254 as a step-by-step trace. Each operation is one frame; the frame keeps the phase,
// the pseudocode line, the Python line and a snapshot of the platform after the operation.
// Visualization limits (not the official bounds, which this build does not verify): at most 30
// operations, content of 1 to 12 lowercase letters, and minute indices from 0 to 11.

const CODE_LINES = [
  'free ids: released ids kept in ascending order; fresh ids come from next_id',
  'upload: take the smallest free id, otherwise the next fresh id, and store the video',
  'remove: if the video exists, delete it and release its id',
  'watch: if the video exists, add a view and return the inclusive substring',
  'like or dislike: if the video exists, add one reaction',
  'getLikesAndDislikes: return [likes, dislikes], or [-1] when the video is missing',
  'getViews: return the view count, or -1 when the video is missing',
  'return one result for each query operation',
]

const PY_LINES = [
  'import heapq',
  '',
  'class VideoSharingPlatform:',
  '    def __init__(self):',
  '        self.free, self.next_id, self.videos = [], 0, {}',
  '',
  '    def upload(self, content):',
  '        if self.free:',
  '            vid = heapq.heappop(self.free)',
  '        else:',
  '            vid, self.next_id = self.next_id, self.next_id + 1',
  '        self.videos[vid] = {"content": content, "views": 0, "likes": 0, "dislikes": 0}',
  '        return vid',
  '',
  '    def remove(self, vid):',
  '        if vid in self.videos:',
  '            del self.videos[vid]',
  '            heapq.heappush(self.free, vid)',
  '',
  '    def watch(self, vid, start, end):',
  '        if vid not in self.videos:',
  '            return ""',
  '        self.videos[vid]["views"] += 1',
  '        return self.videos[vid]["content"][start:end + 1]',
  '',
  '    def like(self, vid):',
  '        if vid in self.videos:',
  '            self.videos[vid]["likes"] += 1',
  '',
  '    def dislike(self, vid):',
  '        if vid in self.videos:',
  '            self.videos[vid]["dislikes"] += 1',
  '',
  '    def get_likes_and_dislikes(self, vid):',
  '        v = self.videos.get(vid)',
  '        return [v["likes"], v["dislikes"]] if v else [-1]',
  '',
  '    def get_views(self, vid):',
  '        v = self.videos.get(vid)',
  '        return v["views"] if v else -1',
]

const pyLine = marker => PY_LINES.findIndex(line => line.includes(marker)) + 1

// Each phase maps to one pseudocode line and one Python line, found by marker text so they cannot drift.
const LINE = {
  upload: { activeLine: 2, pythonLine: pyLine('vid = heapq.heappop') },
  remove: { activeLine: 3, pythonLine: pyLine('del self.videos[vid]') },
  watch: { activeLine: 4, pythonLine: pyLine('return self.videos[vid]["content"]') },
  react: { activeLine: 5, pythonLine: pyLine('self.videos[vid]["likes"] += 1') },
  likes: { activeLine: 6, pythonLine: pyLine('return [v["likes"]') },
  views: { activeLine: 7, pythonLine: pyLine('return v["views"]') },
  done: { activeLine: 8, pythonLine: PY_LINES.length },
}

export const phases = [
  { id: 'upload', label: 'Upload', description: 'Reuse the smallest free id before a fresh one.' },
  { id: 'remove', label: 'Remove', description: 'Release an id so a later upload can take it.' },
  { id: 'watch', label: 'Watch', description: 'Count a view and cut out the requested minutes.' },
  { id: 'react', label: 'Reactions', description: 'Count one like or dislike.' },
  { id: 'likes', label: 'Reaction totals', description: 'Read likes and dislikes, or -1 when missing.' },
  { id: 'views', label: 'View count', description: 'Read the views, or -1 when missing.' },
  { id: 'done', label: 'Result', description: 'All queries answered.' },
]

const OPS = ['upload', 'remove', 'watch', 'like', 'dislike', 'getLikesAndDislikes', 'getViews']
const ID_OPS = OPS.filter(name => name !== 'upload')

export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with an ops list.')
  }
  if (!value || typeof value !== 'object' || Array.isArray(value) || !Array.isArray(value.ops)) {
    throw new Error('Enter a JSON object with an ops list.')
  }
  if (value.ops.length < 1 || value.ops.length > 30) throw new Error('Use between 1 and 30 operations.')
  const ops = value.ops.map((op, index) => {
    if (!Array.isArray(op) || !OPS.includes(op[0])) throw new Error(`Operation ${index} must start with one of: ${OPS.join(', ')}.`)
    if (op[0] === 'upload') {
      if (op.length !== 2 || typeof op[1] !== 'string' || !/^[a-z]{1,12}$/.test(op[1])) {
        throw new Error(`Operation ${index}: upload needs content of 1 to 12 lowercase letters.`)
      }
      return ['upload', op[1]]
    }
    if (!ID_OPS.includes(op[0])) throw new Error(`Operation ${index} is not supported.`)
    if (!Number.isInteger(op[1]) || op[1] < 0) throw new Error(`Operation ${index} needs a nonnegative integer video id.`)
    if (op[0] === 'watch') {
      const [, id, start, end] = op
      if (op.length !== 4 || !Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end > 11 || start > end) {
        throw new Error(`Operation ${index}: watch needs id, start and end with 0 <= start <= end <= 11.`)
      }
      return ['watch', id, start, end]
    }
    if (op.length !== 2) throw new Error(`Operation ${index}: ${op[0]} takes only a video id.`)
    return [op[0], op[1]]
  })
  return { ops }
}

// The comparison each operation makes: a free id (upload), or whether the video exists (the others),
// and for watch, the requested end minute against the last minute of the content.
function compareFor(op, state) {
  if (op[0] === 'upload') {
    return {
      left: { label: 'Free ids', value: state.free.length },
      right: { label: 'Needed', value: 0 },
      op: '>',
      verdict: state.free.length ? 'Reuse the smallest free id.' : 'Nothing is free, so take the next fresh id.',
    }
  }
  const exists = state.videos.some(v => v.id === op[1])
  const base = {
    left: { label: `Video ${op[1]}`, value: exists ? 'present' : 'missing' },
    right: { label: 'Required', value: 'present' },
    op: '==',
    verdict: exists ? 'The video exists, so the operation applies.' : 'The video is missing, so the operation does nothing.',
  }
  if (op[0] === 'watch' && exists) {
    const video = state.videos.find(v => v.id === op[1])
    const last = video.content.length - 1
    return {
      left: { label: 'End minute', value: op[3] },
      right: { label: 'Last minute', value: last },
      op: op[3] <= last ? '<=' : '>',
      verdict: op[3] <= last ? 'The whole range exists in the content.' : 'Slicing stops at the last minute.',
    }
  }
  return base
}

export function buildTrace({ ops }) {
  const free = []
  let nextId = 0
  const videos = new Map()
  const results = []
  const frames = []

  const snapshot = () => ({
    free: [...free].sort((a, b) => a - b),
    videos: [...videos.entries()].sort((a, b) => a[0] - b[0]).map(([id, v]) => ({ id, ...v })),
  })

  ops.forEach((op, index) => {
    const [name, a, b, c] = op
    let result = null
    let phase
    let highlight = null
    let message

    if (name === 'upload') {
      phase = 'upload'
      const before = snapshot()
      const compare = compareFor(op, before)
      let vid
      if (free.length) {
        free.sort((x, y) => x - y)
        vid = free.shift()
      } else {
        vid = nextId
        nextId += 1
      }
      videos.set(vid, { content: a, views: 0, likes: 0, dislikes: 0 })
      result = vid
      message = `Upload "${a}" and receive id ${vid}.`
      frames.push(makeFrame({ phase, op, index, result, message, compare, highlight, state: snapshot() }))
    } else if (name === 'remove') {
      phase = 'remove'
      const compare = compareFor(op, snapshot())
      if (videos.has(a)) {
        videos.delete(a)
        free.push(a)
        message = `Remove video ${a} and release its id.`
      } else {
        message = `Video ${a} is missing, so nothing is released.`
      }
      frames.push(makeFrame({ phase, op, index, result, message, compare, highlight, state: snapshot() }))
    } else if (name === 'watch') {
      phase = 'watch'
      const compare = compareFor(op, snapshot())
      if (videos.has(a)) {
        const video = videos.get(a)
        video.views += 1
        const end = Math.min(c, video.content.length - 1)
        result = video.content.slice(b, end + 1)
        highlight = { id: a, start: b, end }
        message = `Watch video ${a} from minute ${b} to ${c}: "${result}".`
      } else {
        result = ''
        message = `Video ${a} is missing, so the watch returns an empty string.`
      }
      results.push(result)
      frames.push(makeFrame({ phase, op, index, result, message, compare, highlight, state: snapshot() }))
    } else if (name === 'like' || name === 'dislike') {
      phase = 'react'
      const compare = compareFor(op, snapshot())
      if (videos.has(a)) {
        videos.get(a)[`${name}s`] += 1
        message = `Add one ${name} to video ${a}.`
      } else {
        message = `Video ${a} is missing, so the ${name} is ignored.`
      }
      frames.push(makeFrame({ phase, op, index, result, message, compare, highlight, state: snapshot() }))
    } else if (name === 'getLikesAndDislikes') {
      phase = 'likes'
      const compare = compareFor(op, snapshot())
      const v = videos.get(a)
      result = v ? [v.likes, v.dislikes] : [-1]
      results.push(result)
      message = `Likes and dislikes for video ${a}: ${JSON.stringify(result)}.`
      frames.push(makeFrame({ phase, op, index, result, message, compare, highlight, state: snapshot() }))
    } else {
      phase = 'views'
      const compare = compareFor(op, snapshot())
      const v = videos.get(a)
      result = v ? v.views : -1
      results.push(result)
      message = `Views for video ${a}: ${result}.`
      frames.push(makeFrame({ phase, op, index, result, message, compare, highlight, state: snapshot() }))
    }
  })

  frames.push(makeFrame({ phase: 'done', op: null, index: ops.length, result: null, message: 'All operations processed.', compare: null, highlight: null, state: snapshot() }))
  return { input: { ops }, result: results, frames }
}

function makeFrame({ phase, op, index, result, message, compare, highlight, state }) {
  const line = LINE[phase]
  return {
    phase,
    activeLine: line.activeLine,
    pythonLine: line.pythonLine,
    message,
    why: phases.find(p => p.id === phase)?.description,
    op,
    index,
    result,
    compare,
    highlight,
    state,
  }
}

export const code = CODE_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = PY_LINES.join('\n') + '\n'
