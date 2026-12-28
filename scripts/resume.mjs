// Makes public/bello-idris-olamide-resume.pdf from the same data files as the site.
// Run: npm run resume (uses the Chrome or Edge already on this computer)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { profile } from '../src/data/profile.js'
import { projects } from '../src/data/projects.js'
import { documents } from '../src/data/documents.js'
import { articles } from '../src/data/articles.js'
import { campus, education, work } from '../src/data/experience.js'
import { skills } from '../src/data/skills.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const link = (url, text = url.replace('https://', '')) => `<a href="${url}">${esc(text)}</a>`
const job = (j) => `<div class="row"><h3>${esc(j.role)}, <span>${esc(j.place)}</span></h3><time>${j.dates}</time></div>${j.text ? `<p>${esc(j.text)}</p>` : ''}`
const { contact } = profile

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${profile.name} (${profile.handle}) - Resume</title><style>
@page { size: A4; margin: 13mm 16mm }
body { margin: 0; font: 9.6pt/1.4 Arial, sans-serif; color: #1a1a1a }
h1 { font-size: 22pt; line-height: 1; margin: 0 0 5pt } h2 { font-size: 11pt; margin: 10pt 0 4pt; padding-bottom: 2pt; border-bottom: 1pt solid #1a1a1a }
h3 { font-size: 9.8pt; margin: 0 } h3 span { font-weight: 400 } p { margin: 0 0 4pt } h1 small { font-size: 14pt; font-weight: 400 } a { color: #1a1a1a; text-decoration: none }
.row { display: flex; justify-content: space-between; gap: 12pt } time { white-space: nowrap; color: #444 }
</style>
<h1>${profile.name} <small>(${profile.handle})</small></h1>
<p><b>${profile.role}</b>, Ibadan, Nigeria. ${profile.status}.</p>
<p>${link(contact.email, profile.email)} | ${profile.phone} | ${link(contact.x)} | ${link(contact.github)}</p>
<p>${esc(profile.line)} ${esc(profile.contests)}</p>
<h2>Work</h2>${work.map(job).join('')}
<h2>Projects</h2>${projects.map((p) => `<div class="row"><h3>${esc(p.name)}</h3><span>${link(p.live)}</span></div><p>${esc(p.text)} ${p.points[0] ? `${esc(p.points[0])} ` : ''}${esc(p.proof)}. Built with ${esc(p.tools.join(', '))}.</p>`).join('')}
<h2>Selected writing</h2>${documents.map((d) => `<p>${link(`https://server-monk.vercel.app${d.file}`, d.title)} (technical document, ${d.meta})</p>`).join('')}${articles.slice(0, 4).map((a) => `<p>${a.url ? link(a.url, a.title) : esc(a.title)} (${a.project})</p>`).join('')}
<h2>Education</h2>${job({ role: education.course, place: education.school, dates: education.dates, text: education.result })}
<h2>Campus roles</h2>${campus.map(job).join('')}
<h2>Skills</h2>${skills.map((s) => `<p><b>${s.name}:</b> ${esc(s.items.join(', '))}</p>`).join('')}
</html>`

const browser = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync)
if (!browser) throw new Error('Chrome or Edge not found')
const dir = mkdtempSync(join(tmpdir(), 'resume-'))
writeFileSync(join(dir, 'resume.html'), html)
execFileSync(browser, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${join(dir, 'profile')}`,
  `--print-to-pdf=${resolve('public/bello-idris-olamide-resume.pdf')}`, pathToFileURL(join(dir, 'resume.html')).href], { timeout: 45000, stdio: 'ignore' })
console.log('Saved public/bello-idris-olamide-resume.pdf')
