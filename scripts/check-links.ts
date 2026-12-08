// Checks every link in the built site: each internal href must resolve to a
// page in dist/client, and each #fragment to an id on its target page.
// Run after `bun run build`:  bun run check:links
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

const root = "dist/client"
const pages = new Map<string, string>()
const walk = (dir: string) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (name.endsWith(".html")) pages.set(path, readFileSync(path, "utf8"))
  }
}
walk(root)

const resolve = (path: string) =>
  [
    join(root, path),
    join(root, `${path.replace(/\/$/, "")}.html`),
    join(root, path, "index.html"),
  ].find((file) => existsSync(file) && statSync(file).isFile())

const decode = (text: string) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')

const problems: string[] = []
let checked = 0
for (const [file, html] of pages) {
  const page = file.slice(root.length)
  if (page.startsWith("/admin")) continue
  for (const [, raw] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    const href = decode(raw)
    if (!href.startsWith("/") && !href.startsWith("#")) continue
    if (href.startsWith("//")) continue
    checked += 1
    const [path, fragment] = href.split("#")
    const target = path ? resolve(path.split("?")[0]) : file
    if (!target) {
      problems.push(`${page}: ${href} — no such page`)
      continue
    }
    if (fragment && !pages.get(target)?.includes(`id="${fragment}"`))
      problems.push(`${page}: ${href} — no id="${fragment}" on the target`)
  }
}

if (problems.length) {
  console.error([...new Set(problems)].join("\n"))
  console.error(`\n${problems.length} broken of ${checked} internal links`)
  process.exit(1)
}
console.log(`All ${checked} internal links resolve`)
