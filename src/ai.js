import { C } from './config.js';
import { move,walls } from './collision.js';
import { figure } from './art.js';
const E=C.enemy;
// Nodos en las esquinas despejadas. Se precalculan rutas entre coberturas.
export function navigation(level,boxes) {
  const nodes=[], pad=E.radius+E.clearance;
  for (const [x,z,w,,d] of level.cover) for (const a of [-1,1]) for (const b of [-1,1])
    nodes.push({x:x+a*(w/2+pad),z:z+b*(d/2+pad)});
  const clear=(a,b)=>walls(boxes,a.x,0.6,a.z,b.x-a.x,0,b.z-a.z,E.radius)===Infinity;
  const costs=nodes.map(a=>nodes.map(b=>clear(a,b)?Math.hypot(a.x-b.x,a.z-b.z):Infinity));
  for(let k=0;k<nodes.length;k++) for(let i=0;i<nodes.length;i++) for(let j=0;j<nodes.length;j++)
    costs[i][j]=Math.min(costs[i][j],costs[i][k]+costs[k][j]);
  return {nodes,costs,clear};
}
export class Agent {
  constructor(root,spec,index) {
    [this.x,this.z]=spec; this.armed=spec[2]==='gun';
    Object.assign(this,figure(root,this.armed));
    this.hp=C.health; this.radius=E.radius; this.height=E.height;
    this.state='wait'; this.timer=E.reaction+index*E.stagger; this.phase=index;
    this.g.position.set(this.x,0,this.z); this.tx=0; this.tz=0; this.route=null; this.repath=0;
  }
  advance(world,p,dt) {
    const nav=world.nav; this.repath-=dt;
    let target=p;
    const direct=nav.clear(this,p);
    if (!direct && this.repath>0) target=this.route;
    else if (!direct) {
      this.repath=E.repath;
      let best=Infinity; target=null;
      for(let i=0;i<nav.nodes.length;i++) {
        const a=nav.nodes[i]; if(!nav.clear(this,a)) continue;
        const first=Math.hypot(a.x-this.x,a.z-this.z);
        if(first<0.025) continue;
        for(let j=0;j<nav.nodes.length;j++) {
          const b=nav.nodes[j], cost=first+nav.costs[i][j]+Math.hypot(b.x-p.x,b.z-p.z);
          if(cost<best && nav.clear(b,p)) { best=cost; target=a; }
        }
      }
      this.route=target;
    }
    if (!target) return;
    const dx=target.x-this.x,dz=target.z-this.z;
    const dist=Math.hypot(dx,dz), step=Math.min(dist,E.speed*dt);
    if(dist>0) move(this,dx/dist*step,dz/dist*step,world.boxes);
    this.phase+=dt*E.stride;
    this.legs[0].rotation.x=Math.sin(this.phase)*E.swing;
    this.legs[1].rotation.x=-this.legs[0].rotation.x;
    this.g.position.set(this.x,0,this.z);
  }
  tick(world,dt) {
    if(this.hp<=0) return;
    const p=world.player, dx=p.x-this.x,dz=p.z-this.z, d=Math.hypot(dx,dz);
    const visible=walls(world.boxes,this.x,E.muzzle,this.z,dx,0,dz)===Infinity;
    this.timer-=dt;
    if(this.state!=='aim' && this.state!=='fire') this.g.rotation.y=Math.atan2(dx,dz);
    switch(this.state) {
      case 'wait': if(this.timer<=0) this.state='advance'; break;
      case 'advance':
        if(visible && d<E.strike) { this.state='melee'; this.timer=E.windup; }
        else if(this.armed && visible && d<E.range) {
          this.state='aim'; this.timer=E.aim; this.tx=p.x; this.tz=p.z;
        } else this.advance(world,p,dt);
        break;
      case 'aim': if(this.timer<=0) this.state='fire'; break;
      case 'fire':
        world.fire(this.x,E.muzzle,this.z,this.tx-this.x,0,this.tz-this.z,false);
        this.state='wait'; this.timer=E.reload; break;
      case 'melee':
        if(this.timer<=0) {
          if(visible && d<E.strike) p.hp-=C.damage;
          this.state='wait'; this.timer=E.reaction;
        }
        break;
    }
    this.signal.visible=this.state==='aim'||this.state==='fire'||this.state==='melee';
  }
}
