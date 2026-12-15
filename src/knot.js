import {geometry,width,matrix} from './shape.mjs'
export function mount(canvas,rotate){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power',failIfMajorPerformanceCaveat:false})
 if(!gl)return
 const program=gl.createProgram()
 function shader(type,body){
   const s=gl.createShader(type)
   gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+body);gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   gl.attachShader(program,s);gl.deleteShader(s)
 }
 shader(gl.VERTEX_SHADER,`
 in vec3 p,n; in float ao; uniform mat4 rotation;
 out vec3 norm; out float light;
 void main(){
  vec3 v=mat3(rotation)*p;
  gl_Position=vec4(v.xy*(2./${width}),-v.z*.4,1.);
  norm=mat3(rotation)*n;light=ao*(.89+.09*v.z);
 }`)
 shader(gl.FRAGMENT_SHADER,`
 in vec3 norm; in float light;out vec4 frag;
 void main(){
 vec3 v=normalize(norm);
 float d=max(0.,.49+dot(v,vec3(-.28,.54,.26)));
 float l=light*(.62*pow(max(0.,dot(v,vec3(-.38,.55,.744))),17.)+.48*pow(max(0.,dot(v,vec3(.82,.4,.41))),32.)+.24*pow(clamp(1.-v.z,0.,1.),3.));
 float m=light*(.43+.87*d);
 frag=vec4(m+l,.035*m*m+.93*l,.024+.026*m+.87*l,1.);
 }`)
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE)
 const g=geometry(),buffers=[]
 for(let k of ['p','n','ao','index']){
  let b=gl.createBuffer(),type=k==='index'?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER
  buffers.push(b);gl.bindBuffer(type,b);gl.bufferData(type,g[k],gl.STATIC_DRAW)
  if(k!=='index'){let loc=gl.getAttribLocation(program,k);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,k==='ao'?1:3,gl.FLOAT,false,0,0)}
 }
 const uniform=gl.getUniformLocation(program,'rotation')
 let x=0,y=0,z=0,s=0,id=0,visible=true
 function draw(){
  id=0;if(!visible||document.hidden)return
  const target=rotate()
  x+=(target.x-x)*.12;y+=(target.y-y)*.12;z+=(target.z-z)*.12
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniformMatrix4fv(uniform,false,matrix(x,y,z))
  gl.drawElements(gl.TRIANGLES,g.index.length,g.index instanceof Uint32Array?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0)
  canvas.style.opacity=1
  if(Math.abs(target.x-x)+Math.abs(target.y-y)+Math.abs(target.z-z)>.001)wake()
 }
 function wake(){if(!id&&visible)id=requestAnimationFrame(draw)}
 const ro=new ResizeObserver(()=>{s=Math.min(1200,Math.ceil(canvas.clientWidth*devicePixelRatio));canvas.width=canvas.height=s;gl.viewport(0,0,s,s);wake()})
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake()})
 ro.observe(canvas);io.observe(canvas);document.addEventListener('visibilitychange',wake)
 function dispose(){
   ro.disconnect();io.disconnect();cancelAnimationFrame(id);document.removeEventListener('visibilitychange',wake)
   buffers.forEach(b=>gl.deleteBuffer(b));gl.deleteProgram(program);canvas.style.opacity=0
 }
 canvas.addEventListener('webglcontextlost',()=>{dispose();rotate().fallback()},{once:true})
 window.addEventListener('pagehide',e=>{if(!e.persisted)dispose()})
 return wake
}
// Software drawing is only started for an intentional interaction.
export function software(canvas,rotate){
 const ctx=canvas.getContext('2d')
 if(!ctx||typeof Worker==='undefined')return
 let worker,busy=false,pending=0,timer,disposed=false
 function draw(size){
  if(disposed)return
  if(busy){pending=size;return}
  if(!worker){
   worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'})
   worker.onmessage=({data:{size,data}})=>{
    canvas.width=canvas.height=size;ctx.putImageData(new ImageData(data,size,size),0,0)
    canvas.style.opacity=1;canvas.previousElementSibling.style.opacity=0
    busy=false
    if(pending){const next=pending;pending=0;draw(next)}
   }
   worker.onerror=()=>{dispose();canvas.style.opacity=0;canvas.previousElementSibling.style.opacity=1;rotate().fallback()}
  }
  busy=true
  const {x,y,z}=rotate()
  worker.postMessage({x,y,z,size})
 }
 function dispose(){worker?.terminate();disposed=true;clearTimeout(timer)}
 addEventListener('pagehide',e=>{if(!e.persisted)dispose()})
 return ()=>{draw(320);clearTimeout(timer);timer=setTimeout(()=>draw(Math.min(900,Math.round(canvas.clientWidth*1.5))),160)}
}
