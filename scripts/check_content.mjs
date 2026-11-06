import { readFile, access } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import ts from 'typescript'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = await readFile(resolve(root, 'src/data.ts'), 'utf8')
const { outputText } = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } })
const { projects, resumes, profile } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
const ids = new Set()
let imageCount = 0
for (const project of projects) {
  assert.match(project.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Invalid project ID: ${project.id}`)
  assert(!ids.has(project.id), `Duplicate project ID: ${project.id}`)
  ids.add(project.id)
  for (const key of ['title', 'category', 'description', 'contribution']) assert(project[key]?.trim(), `${project.id}: missing ${key}`)
  const galleryPaths = new Set()
  for (const item of project.gallery ?? []) {
    assert(!galleryPaths.has(item.src), `${project.id}: duplicate gallery image ${item.src}`)
    galleryPaths.add(item.src)
  }
  for (const image of [project.cover, ...(project.gallery ?? [])].filter(Boolean)) {
    assert(image.src.startsWith('/images/'), `Image path must begin /images/: ${image.src}`)
    for (const key of ['alt', 'title', 'description']) assert(image[key]?.trim(), `Missing image ${key}: ${image.src}`)
    await access(resolve(root, 'public', image.src.slice(1)))
    imageCount++
  }
  for (const url of [project.demoUrl, project.sourceUrl].filter(Boolean)) assert.equal(new URL(url).protocol, 'https:')
}
for (const resume of resumes) for (const format of ['pdf','docx']) {
  const file = await readFile(resolve(root, 'public', resume[format].slice(1)))
  assert(format === 'pdf' ? file.subarray(0,5).toString() === '%PDF-' : file.subarray(0,2).toString() === 'PK', `Invalid ${format}: ${resume[format]}`)
}
const readme = await readFile(resolve(root, 'github-profile/README.md'), 'utf8')
assert(readme.includes(profile.headline), 'Profile headline differs')
for (const match of readme.matchAll(/(?:src="|\]\()(assets\/[^"\s)]+)/g)) await access(resolve(root, 'github-profile', match[1]))
for (const match of readme.matchAll(/#project-([a-z0-9-]+)/g)) assert(ids.has(match[1]), `Unknown README project anchor: ${match[1]}`)
console.log(`Content verified: ${projects.length} projects, ${imageCount} image references, ${resumes.length * 2} resume files, GitHub assets and project anchors.`)
