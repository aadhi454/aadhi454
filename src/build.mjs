import {build,transform} from 'esbuild'
import projects from './projects.mjs'
import evidence from './evidence.mjs'
import {writeFileSync as write,readFileSync as read} from 'node:fs'
const url=p=>'https://github.com/aadhi454/'+p.repo
const art={
revisit:'<img class="revisit-cover" src="revisit-home.webp" width="1080" height="705" loading="lazy" alt="Actual REVISIT product landing page">',
rally:'<div class="speed"><b>TypeDrift</b><span>AI Access Rally</span></div><img src="rally.webp" width="960" height="660" loading="lazy" alt="Windows gameplay with the waterfront race, KEEP LEFT sign and transcription panel">',
montro:'<svg viewBox="0 0 600 330" class="plot" aria-hidden="true"></svg><strong>MONTRO</strong>',
papers:'<div class="sheet"></div><div class="sheet"></div><strong>PaperCompare</strong>',
claim:'<svg viewBox="0 0 400 350" aria-hidden="true">'+Array.from({length:15},(_,i)=>'<path transform="translate('+(-28+i*4)+' '+(32-i*4)+')" fill="'+(i===14?'#efffe1':'#126553')+'" stroke="#50bb8e" stroke-width="2" d="M200 56 Q246 84 300 90V151 Q300 245 200 296Q100 245 100 151V90Q154 84 200 56"/>').join('')+'<path fill="#126553" d="M210 97h36v38h38v36h-38v38h-36v-38h-38v-36h38z"/></svg>',
neura:'<svg viewBox="0 0 600 330" class="voice" aria-hidden="true"></svg><strong>neura</strong>'
}
function links(p){return (p.demo?'<a class="pill" href="'+p.demo+'">'+p.link+'</a>':'')+(p.privateRepo?'<span class="private-note">Private source</span>':'<a class="under" href="'+url(p)+'">GitHub</a>')}
function proof(p){
 const e=evidence[p.key]
 return `${e.shots?'<h3>Product screenshots</h3><div class="proof-shots">'+e.shots.map(([file,caption])=>'<figure><a href="'+file+'" target="_blank" rel="noopener"><img src="'+file+'" loading="lazy" alt="'+caption+'"></a><figcaption>'+caption+'</figcaption></figure>').join('')+'</div>':''}
 ${e.video?'<h3>Product walkthrough</h3><p class="note">Silent, captioned walkthrough using actual project screenshots; not a recording of live interactions.</p><video controls preload="none" playsinline poster="'+e.shots[0][0]+'" src="'+e.video+'">Download the walkthrough using the link below.</video><a class="under" href="'+e.video+'">Open video directly</a>':''}
 <h3>System architecture</h3><ol class="architecture">${e.architecture.map(([name,detail])=>'<li><strong>'+name+'</strong><span>'+detail+'</span></li>').join('')}</ol>
 ${e.evidence?'<h3>Engineering evidence</h3><div class="metrics">'+e.evidence.map(([value,label,detail])=>'<div><b>'+value+'</b><strong>'+label+'</strong><p>'+detail+'</p></div>').join('')+'</div><p class="note">'+e.source+(e.sourceUrl?' <a href="'+e.sourceUrl+'" class="under">View source</a>':'')+'</p>':''}
 <h3>Scope &amp; limitations</h3><p>${e.limits}</p>`
}
const items=projects.map(p=>`<article class="${p.key} reveal">
<button class="show" aria-haspopup="dialog" data-project="${p.key}">
<span class="art" aria-hidden="true"><span class="scene">${art[p.key]}</span></span>
<span class="caption"><span><span class="title">${p.title}${p.sub?' · '+p.sub:''}</span><span class="kind">${p.kind}</span></span><span class="sr">Read case study</span><span class="plus" aria-hidden="true">+</span></span></button>
<p>${p.intro}</p><div class="shortlinks"><button class="case-link under" data-case="${p.key}" aria-haspopup="dialog">Case study ↗</button>${links(p)}</div>
<template><span class="mono">${p.kind}</span><h2 id="caseTitle">${p.title}${p.sub?' · '+p.sub:''}</h2>
<h3>The problem</h3><p>${p.problem}</p>${p.key==='rally'?'<div class="sample"><label>Correct the OCR draft to match this sign<b>METRO GATE 7</b><input aria-label="Correct the OCR draft" spellcheck="false" autocomplete="off" value="metro gatez"></label><output aria-live="polite">Practice example from a release check</output></div>':''}
<h3>How it works</h3><p>${p.build}</p><h3>My contribution</h3><p>${p.role}</p>
${proof(p)}
<h3>Stack</h3><p>${p.stack}</p>${p.note?'<p class="note">'+p.note+'</p>':''}
<div class="shortlinks">${links(p)}</div></template></article>`).join('\n')
const css=(await transform(read('src/style.css','utf8'),{loader:'css',minify:true})).code
write('dist/index.html',read('src/index.html','utf8').replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<!--projects-->',items))
await build({entryPoints:['src/main.js','src/knot.js','src/worker.js'],outdir:'dist',bundle:true,splitting:true,format:'esm',target:'es2020',minify:true,legalComments:'none'})
