import {width} from './shape.mjs'
export function raster({p,n,ao,index},S,rgb){
const depth=new Float32Array(S*S).fill(-5)
for(let i=0;i<p.length;i+=3){p[i]=S*(.5+p[i]/width);p[i+1]=S*(.5-p[i+1]/width)}
for(let t=0;t<index.length;t+=3){
 let a=3*index[t],b=3*index[t+1],c=3*index[t+2],x=p[a],y=p[a+1],u=p[b]-x,v=p[b+1]-y,w=p[c]-x,h=p[c+1]-y,D=u*h-v*w
 if(D>=0)continue
 for(let j=Math.ceil(y+Math.min(0,v,h));j<=y+Math.max(0,v,h);j++)
 for(let i=Math.ceil(x+Math.min(0,u,w));i<=x+Math.max(0,u,w);i++){
  let B=((i-x)*h-(j-y)*w)/D,C=((j-y)*u-(i-x)*v)/D,A=1-B-C
  if(Math.min(A,B,C)<-1e-6)continue
  let k=j*S+i,Z=p[a+2]*A+p[b+2]*B+p[c+2]*C
  if(i<0||i>=S||j<0||j>=S||Z<=depth[k])continue
  depth[k]=Z
  let X=n[a]*A+n[b]*B+n[c]*C,Y=n[a+1]*A+n[b+1]*B+n[c+1]*C,N=n[a+2]*A+n[b+2]*B+n[c+2]*C,L=Math.hypot(X,Y,N)
  X/=L;Y/=L;N/=L
  let o=(A*ao[a/3]+B*ao[b/3]+C*ao[c/3])*(.89+.09*Z)
  let diffuse=Math.max(0,.49-.28*X+.54*Y+.26*N)
  let spec=.62*Math.max(0,-.38*X+.55*Y+.744*N)**17+.48*Math.max(0,.82*X+.4*Y+.41*N)**32+.24*(1-Math.max(0,N))**3
  let m=o*(.43+.87*diffuse),l=spec*o
  rgb[k*4]=Math.min(255,255*(m+l));rgb[k*4+1]=Math.min(255,255*(.035*m*m+.93*l));rgb[k*4+2]=Math.min(255,255*(.024+.026*m+.87*l));rgb[k*4+3]=255
 }
}
}
