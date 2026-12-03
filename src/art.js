import { wallRelief } from './relief.js';
import * as T from 'three';
const cube=new T.BoxGeometry(1,1,1), facet=new T.IcosahedronGeometry(0.58,0);
const palette={ snow:0xf0f1eb, mist:0xc8d2d0, line:0xaebbb8, slate:0x414b4d,
  ink:0x172022, steel:0x728487, navy:0x19365c, midnight:0x101f3a, fire:0xffbd56,
  light:0xffefd0, cold:0x82ffea };
const mats={};
for (const [key,color] of Object.entries(palette)) {
  mats[key]=['fire','cold','light'].includes(key)?new T.MeshBasicMaterial({color}):
    new T.MeshStandardMaterial({color,flatShading:true,roughness:1});
}
export function part(parent,key,x,y,z,w,h,d,geo=cube) {
  const m=new T.Mesh(geo,mats[key]); m.position.set(x,y,z); m.scale.set(w,h,d);
  parent.add(m); return m;
}
export function equipment(parent,kind) {
  const g=new T.Group(); parent.add(g);
  if (kind==='gun') {
    part(g,'ink',0,0,-0.12,0.13,0.15,0.46);
    part(g,'slate',0,-0.10,0.04,0.11,0.2,0.12).rotation.x=-0.18;
    part(g,'steel',0,0.08,-0.15,0.09,0.025,0.32);
  } else {
    part(g,'slate',0,0,0,0.38,0.34,0.38,facet);
    part(g,'cold',0,0,0,0.22,0.045,0.22);
  }
  return g;
}
export function figure(parent,armed) {
  const g=new T.Group(); parent.add(g);
  const legs=[];
  for (const side of [-1,1]) {
    const hip=new T.Group(); g.add(hip); hip.position.set(side*0.14,0.92,0);
    part(hip,'midnight',0,-0.25,0,0.2,0.52,0.23);
    part(hip,'navy',0,-0.65,0,0.16,0.33,0.17);
    part(hip,'midnight',0,-0.85,0.04,0.19,0.12,0.28); legs.push(hip);
    part(g,'navy',side*0.31,1.37,0.05,0.17,0.39,0.22).rotation.x=-0.48;
    part(g,'midnight',side*0.31,1.26,0.23,0.14,0.16,0.37);
  }
  part(g,'midnight',0,1.04,0,0.42,0.29,0.26);
  part(g,'navy',0,1.35,0,0.68,0.58,0.39,facet);
  part(g,'navy',0,1.75,0,0.37,0.43,0.37,facet);
  part(g,'midnight',0,1.75,0.13,0.23,0.06,0.09);
  if (armed) { const gun=equipment(g,'gun'); gun.position.set(-0.31,1.33,0.39); gun.rotation.y=Math.PI; }
  const signal=part(g,'fire',-0.31,1.34,0.7,0.14,0.14,0.14,facet);
  signal.visible=false; return {g,legs,signal};
}
export function architecture(parent,level,index) {
  const batches={}, boxes=[], tmp=new T.Object3D();
  function block(key,x,y,z,w,h,d,solid=false) {
    tmp.position.set(x,y,z); tmp.scale.set(w,h,d); tmp.updateMatrix();
    (batches[key]??=[]).push(tmp.matrix.clone());
    if (solid) boxes.push([x-w/2,y-h/2,z-d/2,x+w/2,y+h/2,z+d/2]);
  }
  const w=level.width,d=level.depth;
  block('snow',0,-0.15,0,w+1,0.3,d+1,true);
  block('mist',0,5.12,0,w+1,0.24,d+1,true);
  for(let x=-w/2+2;x<w/2;x+=4) block('light',x,4.985,0,0.12,0.025,d);
  for (const sign of [-1,1]) {
    block('mist',sign*(w/2+0.15),2.5,0,0.3,5,d+0.6,true);
    block('snow',0,2.5,sign*(d/2+0.15),w,5,0.3,true);
    block('slate',0,0.18,sign*(d/2-0.01),w,0.24,0.035);
    for (let z=-d/2+1;z<d/2;z+=2) {
      block('snow',sign*(w/2-0.03),2.7,z,0.08,4.5,1.92);
      block('slate',sign*(w/2-0.08),3.72,z,0.03,0.08,1.77);
    }
  }
  for (let x=-w/2+2;x<w/2;x+=2) block('line',x,0.003,0,0.012,0.006,d);
  for (let z=-d/2+2;z<d/2;z+=2) block('line',0,0.003,z,w,0.006,0.012);
  // Señalética de siete segmentos, construida con barras.
  const segments=[[0,1,.8,.14],[.4,.5,.14,.9],[.4,-.5,.14,.9],
    [0,-1,.8,.14],[-.4,-.5,.14,.9],[-.4,.5,.14,.9],[0,0,.8,.14]];
  const digits=['012345','12','01643','01623','5612','05623','056432','012','0123456','015623'];
  const code=String(index+1).padStart(2,'0');
  for (const [offset,num] of [[-1,Number(code[0])],[0.25,Number(code[1])]]) {
    for (const k of digits[num]) {
      const [x,y,a,b]=segments[+k]; block('steel',offset+x,2.7+y,-d/2+0.02,a,b,0.045);
    }
  }
  wallRelief(level.motif,w,d,block);
  for (const [x,z,a,h,b] of level.cover) {
    block('slate',x,h/2,z,a,h,b,true);
    block('steel',x,h-0.035,z,a+0.035,0.07,b+0.035);
    block('mist',x-a*0.22,h*0.7,z+b/2,0.3,0.09,0.02);
    block('line',x,0.013,z,a+0.16,0.02,b+0.16);
  }
  for (const [key,matrices] of Object.entries(batches)) {
    const mesh=new T.InstancedMesh(cube,mats[key],matrices.length);
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m)); parent.add(mesh);
  }
  return boxes;
}
