// Writes patterns.json and similar.json for problem folders from a reviewed spec.
// Spec: [{ number, patterns: [{name, text, subpatterns?: [{name, text}]}], mastery: [{name, text}], similar: [[target, relation, pattern]] }]
// Stops without writing a folder whose similar targets are missing or whose title cannot be read.
import fs from 'fs'
import path from 'path'

const root = path.resolve('src/problems')
const titleOf = n => {
  const file = path.join(root, `Problem${n}`, 'meta.js')
  if (!fs.existsSync(file)) throw new Error(`target ${n} has no folder`)
  const t = fs.readFileSync(file, 'utf8').match(/["']?title["']?\s*:\s*(['"])(.*?)\1/)?.[2]
  if (!t) throw new Error(`no title for ${n}`)
  return t
}

const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
for (const p of spec) {
  const dir = path.join(root, `Problem${p.number}`)
  if (!fs.existsSync(dir)) throw new Error(`no folder for ${p.number}`)
  if (p.similar.length < 3) throw new Error(`${p.number}: need at least 3 similar links`)
  const similar = p.similar.map(([target, relation, pattern]) => {
    if (!['variation_of', 'similar_to'].includes(relation)) throw new Error(`bad relation ${relation}`)
    return { number: Number(target), title: titleOf(target), relation, pattern }
  })
  fs.writeFileSync(path.join(dir, 'patterns.json'), JSON.stringify({ schemaVersion: 1, number: String(p.number), basis: "inferred-from-title-and-tags", patterns: p.patterns, mastery: p.mastery }, null, 2) + '\n')
  fs.writeFileSync(path.join(dir, 'similar.json'), JSON.stringify({ schemaVersion: 1, number: String(p.number), similar }, null, 2) + '\n')
  console.log(`${p.number}: ${p.patterns.length} patterns, ${p.mastery.length} mastery, ${similar.length} similar`)
}
