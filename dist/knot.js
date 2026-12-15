import{a as T,b as A,c as S}from"./chunk-YRQFQQ3F.js";import"./chunk-M7AD2PUT.js";function L(r,h){let e=r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!1});if(!e)return;let i=e.createProgram();function s(t,b){let n=e.createShader(t);if(e.shaderSource(n,`#version 300 es
precision highp float;
`+b),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(n));e.attachShader(i,n),e.deleteShader(n)}if(s(e.VERTEX_SHADER,`
 in vec3 p,n; in float ao; uniform mat4 rotation;
 out vec3 norm; out float light;
 void main(){
  vec3 v=mat3(rotation)*p;
  gl_Position=vec4(v.xy*(2./${T}),-v.z*.4,1.);
  norm=mat3(rotation)*n;light=ao*(.89+.09*v.z);
 }`),s(e.FRAGMENT_SHADER,`
 in vec3 norm; in float light;out vec4 frag;
 void main(){
 vec3 v=normalize(norm);
 float d=max(0.,.49+dot(v,vec3(-.28,.54,.26)));
 float l=light*(.62*pow(max(0.,dot(v,vec3(-.38,.55,.744))),17.)+.48*pow(max(0.,dot(v,vec3(.82,.4,.41))),32.)+.24*pow(clamp(1.-v.z,0.,1.),3.));
 float m=light*(.43+.87*d);
 frag=vec4(m+l,.035*m*m+.93*l,.024+.026*m+.87*l,1.);
 }`),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return;e.useProgram(i),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE);let a=A(),m=[];for(let t of["p","n","ao","index"]){let b=e.createBuffer(),n=t==="index"?e.ELEMENT_ARRAY_BUFFER:e.ARRAY_BUFFER;if(m.push(b),e.bindBuffer(n,b),e.bufferData(n,a[t],e.STATIC_DRAW),t!=="index"){let x=e.getAttribLocation(i,t);e.enableVertexAttribArray(x),e.vertexAttribPointer(x,t==="ao"?1:3,e.FLOAT,!1,0,0)}}let E=e.getUniformLocation(i,"rotation"),l=0,d=0,o=0,c=0,u=0,g=!0;function p(){if(u=0,!g||document.hidden)return;let t=h();l+=(t.x-l)*.12,d+=(t.y-d)*.12,o+=(t.z-o)*.12,e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniformMatrix4fv(E,!1,S(l,d,o)),e.drawElements(e.TRIANGLES,a.index.length,a.index instanceof Uint32Array?e.UNSIGNED_INT:e.UNSIGNED_SHORT,0),r.style.opacity=1,Math.abs(t.x-l)+Math.abs(t.y-d)+Math.abs(t.z-o)>.001&&f()}function f(){!u&&g&&(u=requestAnimationFrame(p))}let v=new ResizeObserver(()=>{c=Math.min(1200,Math.ceil(r.clientWidth*devicePixelRatio)),r.width=r.height=c,e.viewport(0,0,c,c),f()}),w=new IntersectionObserver(([t])=>{g=t.isIntersecting,g&&f()});v.observe(r),w.observe(r),document.addEventListener("visibilitychange",f);function y(){v.disconnect(),w.disconnect(),cancelAnimationFrame(u),document.removeEventListener("visibilitychange",f),m.forEach(t=>e.deleteBuffer(t)),e.deleteProgram(i),r.style.opacity=0}return r.addEventListener("webglcontextlost",()=>{y(),h().fallback()},{once:!0}),window.addEventListener("pagehide",t=>{t.persisted||y()}),f}function _(r,h){let e=r.getContext("2d");if(!e||typeof Worker>"u")return;let i,s=!1,a=0,m,E=!1;function l(o){if(E)return;if(s){a=o;return}i||(i=new Worker(new URL("./worker.js",import.meta.url),{type:"module"}),i.onmessage=({data:{size:p,data:f}})=>{if(r.width=r.height=p,e.putImageData(new ImageData(f,p,p),0,0),r.style.opacity=1,r.previousElementSibling.style.opacity=0,s=!1,a){let v=a;a=0,l(v)}},i.onerror=()=>{d(),r.style.opacity=0,r.previousElementSibling.style.opacity=1,h().fallback()}),s=!0;let{x:c,y:u,z:g}=h();i.postMessage({x:c,y:u,z:g,size:o})}function d(){i?.terminate(),E=!0,clearTimeout(m)}return addEventListener("pagehide",o=>{o.persisted||d()}),()=>{l(320),clearTimeout(m),m=setTimeout(()=>l(Math.min(900,Math.round(r.clientWidth*1.5))),160)}}export{L as mount,_ as software};
