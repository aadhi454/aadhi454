import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,statSync} from 'node:fs'
import {geometry,matrix} from './shape.mjs'
import {raster} from './raster.mjs'
import projects from './projects.mjs'
const html=readFileSync('dist/index.html','utf8')
test('Every case study has a project link, problem, implementation, role and stack',()=>{
 assert.equal(projects.length,6)
 for(const p of projects)for(const key of ['title','problem','build','role','stack'])assert.ok(p[key]&&html.includes(p[key]))
 assert.equal(new Set(projects.map(p=>p.key)).size,6)
})
test('Evidence includes diagrams and keeps private sources private',()=>{
 assert.equal((html.match(/class="architecture"/g)||[]).length,6)
 assert.doesNotMatch(html,/github\.com\/aadhi454\/revisit-saas/)
 assert.match(html,/Fictional demonstration data/i)
})
test('Internal links and local files resolve',()=>{
 for(const [,v] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)){
  if(v.startsWith('#'))assert.ok(html.includes('id="'+v.slice(1)+'"'))
  else if(!/^(https:|mailto:)/.test(v))assert.ok(existsSync('dist/'+v),v)
 }
})
test('No private contact fields or test-only scripts shipped',()=>{
 assert.doesNotMatch(html,/\+91|@cmrit|axe.min|qa.html/)
 assert.ok(!existsSync('dist/qa.html')&&!existsSync('dist/axe.min.js'))
})
test('Hero geometry and rotation matrices are finite',()=>{
 const g=geometry()
 assert.ok([g.p,g.n,g.ao,matrix(.2,.3,.4)].every(a=>a.every(Number.isFinite)))
 assert.ok(g.index.every(i=>i<g.p.length/3))
})
test('Software renderer produces opaque geometry and transparent margins',()=>{
 const pixel=new Uint8ClampedArray(4*100*100)
 raster(geometry(),100,pixel)
 const filled=pixel.filter((b,i)=>i%4===3&&b===255).length
 assert.ok(filled>2500&&filled<9000)
 assert.equal(pixel[3],0)
})
test('Main and deferred scripts fit transfer budgets',()=>{
 assert.ok(statSync('dist/main.js').size<64000)
 assert.ok(statSync('dist/knot.webp').size<105000)
})
