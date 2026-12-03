// El barrido devuelve una fracción del segmento o Infinity.
export function boxHit(x,y,z,dx,dy,dz,b,r=0) {
  let near=0, far=1;
  for (let i=0;i<3;i++) {
    const p=i===0?x:i===1?y:z, d=i===0?dx:i===1?dy:dz;
    const lo=b[i]-r, hi=b[i+3]+r;
    if (Math.abs(d)<1e-9) { if (p<lo || p>hi) return Infinity; continue; }
    const a=(lo-p)/d, c=(hi-p)/d;
    near=Math.max(near,Math.min(a,c)); far=Math.min(far,Math.max(a,c));
    if (near>far) return Infinity;
  }
  return near;
}
export function walls(boxes,x,y,z,dx,dy,dz,r=0) {
  let t=Infinity;
  for (let i=0;i<boxes.length;i++) t=Math.min(t,boxHit(x,y,z,dx,dy,dz,boxes[i],r));
  return t;
}
export function bodyHit(x,y,z,dx,dy,dz,actor,r=0) {
  const ox=x-actor.x, oz=z-actor.z, radius=r+actor.radius;
  const a=dx*dx+dz*dz, b=ox*dx+oz*dz, c=ox*ox+oz*oz-radius*radius;
  let lo=0, hi=1;
  if (a<1e-12) { if (c>0) return Infinity; }
  else {
    const disc=b*b-a*c;
    if (disc<0) return Infinity;
    const root=Math.sqrt(disc);
    lo=Math.max(lo,(-b-root)/a); hi=Math.min(hi,(-b+root)/a);
  }
  if (Math.abs(dy)<1e-9) { if (y < -r || y>actor.height+r) return Infinity; }
  else {
    const t=(-r-y)/dy, u=(actor.height+r-y)/dy;
    lo=Math.max(lo,Math.min(t,u)); hi=Math.min(hi,Math.max(t,u));
  }
  return lo<=hi?lo:Infinity;
}
export function move(actor,dx,dz,boxes) {
  // Barrer por ejes permite deslizarse a lo largo de una cara.
  const y=actor.radius+0.01;
  let t=walls(boxes,actor.x,y,actor.z,dx,0,0,actor.radius);
  actor.x+=dx*Math.min(1,Math.max(0,t-0.0001));
  t=walls(boxes,actor.x,y,actor.z,0,0,dz,actor.radius);
  actor.z+=dz*Math.min(1,Math.max(0,t-0.0001));
}
