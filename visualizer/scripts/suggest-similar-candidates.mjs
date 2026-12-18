// Proposes similar.json candidates for problem folders that have patterns.json but no similar.json.
// Ranks other problem folders by shared meta.js tags (Jaccard), so a human or the generator can
// author the relation and pattern sentence. Usage: node scripts/suggest-similar-candidates.mjs [--all] [--top 4]
import fs from 'fs'
import path from 'path'

const root = path.resolve('src/problems')
const args = process.argv.slice(2)
const top = Number(args[args.indexOf('--top') + 1] || 4)
const onlyMissing = !args.includes('--all')

function readMeta(dir) {
  const file = path.join(dir, 'meta.js')
  if (!fs.existsSync(file)) return null
  const text = fs.readFileSync(file, 'utf8')
  const title = text.match(/title:\s*(['"])(.*?)\1/)?.[2] ?? ''
  const tagsRaw = text.match(/tags:\s*\[([^\]]*)\]/)?.[1] ?? ''
  const tags = [...tagsRaw.matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1].toLowerCase())
  return { title, tags: new Set(tags.filter(t => t !== 'general')) }
}

const folders = fs.readdirSync(root).filter(d => d.startsWith('Problem'))
const meta = new Map()
for (const d of folders) { const m = readMeta(path.join(root, d)); if (m) meta.set(d.slice(7), m) }

const targets = folders.filter(d => {
  if (!fs.existsSync(path.join(root, d, 'patterns.json'))) return false
  return !onlyMissing || !fs.existsSync(path.join(root, d, 'similar.json'))
})

for (const d of targets) {
  const n = d.slice(7)
  const me = meta.get(n)
  if (!me) continue
  const scored = [...meta.entries()]
    .filter(([k]) => k !== n)
    .map(([k, o]) => {
      const inter = [...me.tags].filter(t => o.tags.has(t)).length
      const union = new Set([...me.tags, ...o.tags]).size || 1
      return { k, title: o.title, score: inter / union }
    })
    .filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score || Number(a.k) - Number(b.k))
    .slice(0, top)
  console.log(`${n} ${me.title} [${[...me.tags].join(', ')}]`)
  for (const c of scored) console.log(`    ${c.k} ${c.title} (${c.score.toFixed(2)})`)
}
console.log(`targets: ${targets.length}`)
