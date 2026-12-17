import { TrackedMap, hashmapView } from '../../components/shared/hashmapModel.js'

export function parseInput(text) {
  const input = JSON.parse(text)
  const need = (ok, message) => { if (!ok) throw new Error(message) }
  need(input && typeof input === 'object' && !Array.isArray(input), 'Use a JSON object.')
  need(Array.isArray(input.paths) && input.paths.length >= 1 && input.paths.length <= 20, 'Use 1-20 directory records.')
  const full = new Set()
  for (const record of input.paths) {
    need(typeof record === 'string' && record.length <= 400 && /^[A-Za-z0-9_/-]+(?: [A-Za-z0-9_.-]+\([A-Za-z0-9]+\))+$/.test(record), 'Use directory followed by space-separated filename(content) tokens with alphanumeric content.')
    const [directory, ...files] = record.split(' ')
    for (const file of files) {
      const path = `${directory}/${file.slice(0, file.indexOf('('))}`
      need(!full.has(path), 'Each full file path must occur only once.')
      full.add(path)
    }
  }
  return input
}

export function buildTrace(input) {
  const paths = input.paths
  const groups = new TrackedMap('content groups', { keyLabel: 'content', valueLabel: 'paths' })
  const frames = []
  const marks = {}
  const table = () => [...groups].map(([content, list]) => [content, list.length, list.join(', '), list.length > 1 ? 'duplicate' : 'unique so far'])
  const base = (phase, message, activeLine, extra = {}) => frames.push({
    sequence: paths, index: -1, marks: { ...marks }, metrics: {}, table: table(), tableHeaders: ['Content', 'Files', 'Full paths', 'Status'], tableCaption: 'Groups by content', ...hashmapView(groups), ...extra, message, phase, activeLine,
  })
  base('start', 'Two files are duplicates exactly when their contents match, regardless of directory or name. Bucket every full path under its content in a hash map.', 1)
  paths.forEach((record, index) => {
    const [directory, ...files] = record.split(' ')
    for (const file of files) {
      const split = file.indexOf('(')
      const name = file.slice(0, split), content = file.slice(split + 1, -1), path = `${directory}/${name}`
      const existing = groups.has(content) ? groups.get(content) : null
      groups.set(content, [...(existing ?? []), path])
      const size = groups.get(content).length
      marks[index] = `read ${name}`
      base('update', existing ? `${path} has content "${content}", which is already a key: append it. The group now holds ${size} paths, so it is a duplicate group.`
        : `${path} has content "${content}", a new key: start a group with this single path.`, 5, { index, metrics: { path, content, groupSize: size } })
    }
  })
  const result = [...groups.values()].filter(list => list.length > 1).map(list => [...list])
  base('inspect', `Every record is read. Keep only the groups with at least two paths: ${result.length} found.`, 6, { index: -1, metrics: { duplicateGroups: result.length, groups: groups.size } })
  frames.push({ ...frames.at(-1), result, message: `${result.length} duplicate-content group${result.length === 1 ? '' : 's'}: ${result.map(g => `[${g.join(', ')}]`).join(' ') || 'none'}.`, phase: 'done', activeLine: 7 })
  return { input, result, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "Group file paths whose stored contents are identical."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "Parse each directory record into file names and their parenthesized contents. Contents become hash keys; append full paths to their group and emit only groups containing at least two files."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "Parse each directory record into file names and their parenthesized contents. Contents become hash keys; append full paths to their group and emit only groups containing at least two files."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "Group file paths whose stored contents are identical."
  }
]
export const code = [
  'groups = empty map content -> list of paths',
  'for each directory record:',
  '    split into directory and file tokens',
  '    for each file token name(content):',
  '        groups[content].append(directory/name)',
  'keep groups with at least two paths',
  'return those groups',
].map((text, i) => ({ line: i + 1, text }))

export const python = "def findDuplicate(paths):\n    groups = {}\n    for record in paths:\n        directory, *files = record.split(' ')\n        for file in files:\n            name, content = file.split('(', 1)\n            content = content[:-1]\n            groups.setdefault(content, []).append(directory + '/' + name)  # step: group\n    return [group for group in groups.values() if len(group) > 1]  # step: return"
