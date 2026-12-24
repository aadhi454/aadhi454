import {animate,stagger} from 'animejs'
import Lenis from 'lenis'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)')
const stage=$('.stage'),model=$('.model'),img=$('.model img'),hero=$('.hero'),dialog=$('dialog'),cursor=$('.cursor')
let lenis,raf,modalTrigger
function scrollMode(){
 lenis?.destroy();lenis=null
 if(!reduce.matches&&!navigator.connection?.saveData){
  lenis=new Lenis({autoRaf:true,anchors:true,lerp:.115,smoothWheel:true,syncTouch:false})
 }
}
scrollMode();reduce.addEventListener('change',scrollMode)
if(!reduce.matches&&!location.hash){
 animate('h1 b',{y:[26,0],opacity:[.12,1],duration:680,delay:stagger(85),ease:'outExpo'})
 animate('.orbit',{scale:[.86,1],rotate:[-15,0],duration:1100,ease:'outExpo'})
 animate('.actions,.hint',{opacity:[0,1],y:[10,0],duration:500,delay:stagger(100,{start:220})})
 animate('.brand img',{scaleX:[.4,1],duration:540,ease:'outExpo'})
}
let active=new Set()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 const node=e.target
 if(e.isIntersecting){
  active.add(node)
  if(!reduce.matches&&!node.dataset.seen){
   animate(node,{opacity:[.4,1],y:[28,0],duration:620,ease:'outQuart'})
  }
  node.dataset.seen='yes'
 }else active.delete(node)
}),{rootMargin:'35px'})
all('.reveal').forEach(n=>observer.observe(n))
let seed=41
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function path(parent,d,stroke,opacity,width){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path')
 Object.entries({d,stroke,opacity,'stroke-width':width}).forEach(([key,value])=>p.setAttribute(key,value));parent.append(p)
}
for(let j=0;j<50;j++){
 let d='M0 165',y=165
 for(let i=1;i<=100;i++){y+=(random()-.5)*22+(j-25)*.054;d+='L'+i*6+' '+Math.round(y)}
 path($('.plot'),d,j%4?'#cfff5b':'#fafafa',.22,1.1)
}
for(let j=0;j<54;j++){
 let d=''
 for(let i=0;i<=600;i+=3){
  let y=165+Math.sin(i*.015+j*.056)*(42+86*Math.pow(Math.cos(i*.016),2))*Math.sin(j*.058)
  d+=(i?'L':'M')+i+' '+Math.round(y)
 }
 path($('.voice'),d,j<28?'#f998ff':'#84faff',.58,1.2)
}
let softwareDraw,turn=0,tilt=0,mx=0,my=0,scrollTilt=0,wake=null,drag=null,moved=false
function fallback(){wake=null;softwareDraw=null;img.style.transform='rotate('+turn*.45+'rad)'}
function move(){if(wake)wake();else if(softwareDraw)softwareDraw();else fallback()}
function rotate(){return {x:tilt+(wake?my*.4:0),y:turn+(wake?mx*.48:0),z:wake?scrollTilt:0,fallback}}
async function load(){
 if(wake||reduce.matches||navigator.connection?.saveData||navigator.deviceMemory<=2)return
 try{
  const {mount,software}=await import('./knot.js');wake=mount($('canvas'),rotate)
  if(!wake)softwareDraw=software($('canvas'),rotate)
  if(wake)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(wake)img.style.opacity='0'}))
 }catch{fallback()}
}
$('canvas').addEventListener('webglcontextlost',()=>img.style.opacity='1')
if('requestIdleCallback' in window)requestIdleCallback(load,{timeout:1800});else setTimeout(load,750)
model.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,turn,tilt];moved=false;model.setPointerCapture(e.pointerId)})
model.addEventListener('pointermove',e=>{
 if(!drag)return
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 if(Math.abs(dx)+Math.abs(dy)>3)moved=true
 turn=drag[2]+dx*.009;tilt=drag[3]+dy*.009;move()
})
model.onpointercancel=model.onlostpointercapture=()=>drag=null
model.onclick=e=>{if(!moved||e.detail===0){turn+=1.25;move()}}
model.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
 e.preventDefault();turn+=e.key==='ArrowLeft'?-.55:e.key==='ArrowRight'?.55:0;tilt+=e.key==='ArrowUp'?-.55:e.key==='ArrowDown'?.55:0;move()
}
hero.onpointermove=e=>{
 if(drag||!fine.matches||reduce.matches)return
 const b=hero.getBoundingClientRect()
 mx=(e.clientX-b.x)/b.width-.5;my=(e.clientY-b.y)/b.height-.5
 stage.style.setProperty('--mx',50+mx*65+'%');stage.style.setProperty('--my',50+my*65+'%');wake?.()
}
hero.onpointerleave=()=>{mx=my=0;wake?.()}
addEventListener('scroll',()=>{
 if(reduce.matches||raf)return
 raf=requestAnimationFrame(()=>{
  raf=0;scrollTilt=Math.min(.36,scrollY*.00065);wake?.()
  for(let n of active){
   let el=n.querySelector('.scene')
   if(!el)continue
   let b=el.parentNode.getBoundingClientRect()
   el.style.setProperty('--offset',Math.max(-1,Math.min(1,(b.top+b.height/2-innerHeight/2)/innerHeight))*b.height*.023+'px')
  }
 })
},{passive:true})
document.onpointermove=e=>{
 if(fine.matches&&!reduce.matches)cursor.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'
}
all('.magnet').forEach(a=>{
 let anim
 a.onpointermove=e=>{
  if(!fine.matches||reduce.matches)return
  anim?.cancel()
  let b=a.getBoundingClientRect()
  a.style.transform='translate('+(e.clientX-b.x-b.width/2)*.09+'px,'+(e.clientY-b.y-b.height/2)*.15+'px)'
 }
 a.onpointerleave=()=>{if(!reduce.matches)anim=animate(a,{x:0,y:0,duration:300,ease:'outCubic'})}
})
all('[data-layout]').forEach(btn=>btn.onclick=()=>{
 $('.projects').classList.toggle('list',btn.dataset.layout==='list')
 all('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
 if(!reduce.matches)animate('article',{opacity:[.45,1],duration:300,delay:stagger(45)})
 lenis?.resize()
})
all('.show').forEach(btn=>btn.onclick=()=>{
 modalTrigger=btn
 $('.content').replaceChildren(btn.parentNode.querySelector('template').content.cloneNode(true))
 dialog.showModal();dialog.scrollTop=0;lenis?.stop()
 if(!reduce.matches)animate(dialog,{opacity:[0,1],y:[24,0],duration:320,ease:'outQuart'})
})
all('[data-case]').forEach(btn=>btn.onclick=()=>btn.closest('article').querySelector('.show').click())
dialog.onclose=()=>{$('.content').replaceChildren();lenis?.start();modalTrigger?.focus({preventScroll:true})}
dialog.onclick=e=>{if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}}
$('.copy').onclick=async()=>{
 const a=$('.mail a'),status=$('[role=status]')
 try{await navigator.clipboard.writeText(a.textContent);status.textContent='Email copied'}
 catch{window.getSelection().selectAllChildren(a);status.textContent='Email selected for copying'}
}
dialog.addEventListener('input',e=>{
 if(!e.target.matches('.sample input'))return
 let attempt=e.target.value.trim().replace(/\s+/g,' ').toUpperCase()
 $('.sample output').textContent=attempt==='METRO GATE 7'?'Exact match. You restored the gate number.':'Check the spacing and the last character.'
})
