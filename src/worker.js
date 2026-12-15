import {matrix,geometry} from './shape.mjs'
import {raster} from './raster.mjs'
const g=geometry()
self.onmessage=({data:{x,y,z,size}})=>{
 const m=matrix(x,y,z)
 function transform(src){
  const out=new Float32Array(src.length)
  for(let i=0;i<src.length;i+=3)for(let j=0;j<3;j++)out[i+j]=m[j]*src[i]+m[j+4]*src[i+1]+m[j+8]*src[i+2]
  return out
 }
 const data=new Uint8ClampedArray(size*size*4)
 raster({...g,p:transform(g.p),n:transform(g.n)},size,data)
 postMessage({size,data},[data.buffer])
}
