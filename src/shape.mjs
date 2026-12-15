import {Curve} from 'three/src/extras/core/Curve.js'
import {Vector3} from 'three/src/math/Vector3.js'
import {TubeGeometry} from 'three/src/geometries/TubeGeometry.js'
import {Matrix4} from 'three/src/math/Matrix4.js'
class Loop extends Curve {
 getPoint(t,v=new Vector3()){
   let u=2*Math.PI*t,r=1.13+.51*Math.cos(3*u);
   return v.set(r*Math.sin(2*u),r*Math.cos(2*u),.71*Math.sin(3*u))
 }
}
export const width=4.45
export function geometry(){
 let path=new Loop();path.arcLengthDivisions=1200
 const rings=180,steps=6*rings,around=40
 const g=new TubeGeometry(path,steps,.418,around,true)
 const {position:p,normal:n}=g.attributes
 const occlusion=new Float32Array(n.count),v=new Vector3(),u=new Vector3(),d=new Vector3()
 let centers=Array.from({length:60},(_,i)=>path.getPointAt(i/60))
 for(let i=0;i<n.count;i++){
  let s=Math.floor(i/(around+1)),angle=2*Math.PI*s/6
  u.fromBufferAttribute(n,i);v.fromBufferAttribute(p,i)
  let oc=0
  for(let c of centers){
   d.subVectors(c,v);let l=d.lengthSq()
   if(l<3)oc+=Math.max(0,d.dot(u)+.1)*(.99-l/3)/Math.max(.25,l*l)
  }
  occlusion[i]=Math.exp(-.17*oc)*(.89+.11*Math.cos(angle))
  v.addScaledVector(u,.012*Math.cos(angle));p.setXYZ(i,v.x,v.y,v.z)
  u.addScaledVector(g.tangents[s],.55*Math.sin(angle)).normalize()
  n.setXYZ(i,u.x,u.y,u.z)
 }
 g.rotateZ(-.39);g.rotateX(-.15);g.rotateY(-.18);g.center()
 return {p:p.array,n:n.array,ao:occlusion,index:g.index.array}
}
export function matrix(x,y,z){return new Matrix4().makeRotationX(x).multiply(new Matrix4().makeRotationY(y)).multiply(new Matrix4().makeRotationZ(z)).elements}
