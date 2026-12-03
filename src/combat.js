import { Group,Vector3 } from 'three';
import { C } from './config.js';
import { architecture,equipment,part } from './art.js';
import { Agent,navigation } from './ai.js';
import { bodyHit,walls } from './collision.js';
const W=C.weapon,B=C.bullet,D=C.debris;
function pool(n,make) {
  return Array.from({length:n},()=>{ const s=make(); s.g.visible=false; return s; });
}
function free(slots) {
  for(let i=0;i<slots.length;i++) if(!slots[i].g.visible) return slots[i];
}
export class Arena {
  constructor(scene,level,index,player,sound) {
    this.root=new Group(); scene.add(this.root);
    this.player=player; this.sound=sound; this.dir=new Vector3();
    this.boxes=architecture(this.root,level,index); this.nav=navigation(level,this.boxes);
    this.agents=level.agents.map((s,i)=>new Agent(this.root,s,i));
    this.remaining=this.agents.length;
    this.bullets=pool(B.pool,()=>({g:part(this.root,'fire',0,0,0,0.075,0.075,0.44)}));
    this.bits=pool(D.pool,()=>({g:part(this.root,'navy',0,0,0,0.16,0.22,0.13)}));
    this.items=pool(level.agents.length+level.items.length+2,()=>{
      const g=new Group(); this.root.add(g);
      return {g,gun:equipment(g,'gun'),core:equipment(g,'core')};
    });
    for(const [x,z,type] of level.items) this.drop(type,W.dropAmmo,x,W.itemRadius,z);
  }
  dispose() {
    this.root.removeFromParent();
    this.root.traverse(o=>{ if(o.isInstancedMesh) o.dispose(); });
  }
  drop(type,ammo,x,y,z) {
    const s=free(this.items); if(!s) return;
    s.type=type; s.ammo=ammo; s.g.visible=true; s.g.position.set(x,y,z);
    s.g.rotation.set(0,0,0); s.gun.visible=type==='gun'; s.core.visible=!s.gun.visible;
    s.vx=0; s.vy=0; s.vz=0; s.flying=false; return s;
  }
  nearest() {
    const p=this.player; let best=C.player.reach, result=null;
    for(let i=0;i<this.items.length;i++) {
      const o=this.items[i], v=o.g.position;
      if(!o.g.visible || o.flying) continue;
      const dx=v.x-p.x,dz=v.z-p.z,d=Math.hypot(dx,dz);
      if(d<=best && walls(this.boxes,p.x,C.player.eye,p.z,dx,v.y-C.player.eye,dz)===Infinity)
        { best=d; result=o; }
    }
    return result;
  }
  damage(agent) {
    agent.hp-=C.damage; if(agent.hp>0) return;
    agent.g.visible=false; this.remaining--; this.sound('break');
    if(agent.armed) this.drop('gun',W.dropAmmo,agent.x,W.itemRadius,agent.z);
    for(let i=0;i<D.burst;i++) {
      const s=free(this.bits); if(!s) break;
      s.g.visible=true; s.g.position.set(agent.x,0.35+Math.random(),agent.z);
      s.vx=(Math.random()-0.5)*D.spread; s.vz=(Math.random()-0.5)*D.spread;
      s.vy=Math.random()*D.lift; s.life=D.life;
    }
  }
  trace(x,y,z,dx,dy,dz,r,friendly) {
    let t=walls(this.boxes,x,y,z,dx,dy,dz,r); this.victim=null;
    if(friendly) {
      for(let i=0;i<this.agents.length;i++) {
        const a=this.agents[i]; if(a.hp<=0) continue;
        const hit=bodyHit(x,y,z,dx,dy,dz,a,r);
        if(hit<t) { t=hit; this.victim=a; }
      }
    } else {
      const hit=bodyHit(x,y,z,dx,dy,dz,this.player,r);
      if(hit<t) { t=hit; this.victim=this.player; }
    }
    return t;
  }
  impact() {
    if(this.victim===this.player) this.player.hp-=C.damage;
    else if(this.victim) this.damage(this.victim);
  }
  fire(x,y,z,dx,dy,dz,friendly) {
    const s=free(this.bullets), mag=Math.hypot(dx,dy,dz);
    if(!s || !mag) return false;
    s.g.visible=true; s.g.position.set(x,y,z); s.life=B.life; s.friendly=friendly;
    s.vx=B.speed*dx/mag; s.vy=B.speed*dy/mag; s.vz=B.speed*dz/mag;
    s.g.rotation.set(-Math.asin(dy/mag),Math.atan2(dx,dz),0,'YXZ');
    this.sound(friendly?'shot':'enemy'); return true;
  }
  action(key) {
    const p=this.player,d=this.dir; p.camera.getWorldDirection(d);
    if(key==='take') {
      const s=this.nearest(); if(!s) return false;
      const type=s.type,ammo=s.ammo; s.g.visible=false;
      if(p.item) this.drop(p.item,p.ammo,s.g.position.x,W.itemRadius,s.g.position.z);
      p.item=type; p.ammo=ammo; this.sound('take'); return true;
    }
    if(p.cool>0) return false;
    if(key==='throw' && p.item) {
      const s=this.drop(p.item,p.ammo,p.x,C.player.eye,p.z); if(!s) return false;
      s.flying=true; s.vx=d.x*W.throwSpeed; s.vy=d.y*W.throwSpeed; s.vz=d.z*W.throwSpeed;
      p.item=null; p.ammo=0; this.sound('swing');
    } else if(key==='shot' && p.item==='gun') {
      if(!p.ammo || !this.fire(p.x,C.player.eye,p.z,d.x,d.y,d.z,true)) return false;
      p.ammo--;
    } else if(key==='punch' || key==='shot') {
      const r=C.player.punch;
      this.trace(p.x,C.player.eye,p.z,d.x*r,d.y*r,d.z*r,C.player.fistRadius,true);
      this.impact(); this.sound('swing');
    } else return false;
    p.cool=key==='punch'||(key==='shot' && p.item!=='gun')?W.punchDelay:W.shotDelay;
    p.kick=W.recoil; return true;
  }
  tick(dt) {
    const p=this.player;
    p.cool=Math.max(0,p.cool-dt); p.kick*=Math.exp(-W.settle*dt);
    for(let i=0;i<this.bullets.length;i++) {
      const s=this.bullets[i]; if(!s.g.visible) continue;
      const v=s.g.position,dx=s.vx*dt,dy=s.vy*dt,dz=s.vz*dt;
      const t=this.trace(v.x,v.y,v.z,dx,dy,dz,B.radius,s.friendly);
      if(t!==Infinity) { this.impact(); s.g.visible=false; }
      else { v.x+=dx; v.y+=dy; v.z+=dz; s.life-=dt; if(s.life<=0) s.g.visible=false; }
    }
    for(let i=0;i<this.items.length;i++) {
      const s=this.items[i]; if(!s.g.visible || !s.flying) continue;
      const v=s.g.position; s.vy-=W.gravity*dt;
      const dx=s.vx*dt,dy=s.vy*dt,dz=s.vz*dt;
      const t=this.trace(v.x,v.y,v.z,dx,dy,dz,W.itemRadius,true);
      const f=t===Infinity?1:Math.max(0,t-0.001/Math.max(0.001,Math.hypot(dx,dy,dz)));
      v.x+=dx*f; v.y+=dy*f; v.z+=dz*f; s.g.rotation.x+=dt*D.spin;
      if(t!==Infinity) {
        this.impact(); s.vx=0; s.vz=0; s.vy=0;
        if(dy<0 && walls(this.boxes,v.x,v.y,v.z,0,-0.003,0,W.itemRadius)!==Infinity) {
          s.flying=false; s.g.rotation.x=0;
        }
      }
    }
    for(let i=0;i<this.bits.length;i++) {
      const s=this.bits[i]; if(!s.g.visible) continue;
      const v=s.g.position; s.life-=dt;
      if(s.life<=0) { s.g.visible=false; continue; }
      s.vy-=W.gravity*dt;
      if(v.y>0.12) { v.x+=s.vx*dt; v.z+=s.vz*dt; v.y=Math.max(0.12,v.y+s.vy*dt); s.g.rotation.z+=D.spin*dt; }
    }
    for(let i=0;i<this.agents.length && p.hp>0;i++) this.agents[i].tick(this,dt);
  }
}
