import { C } from './config.js';
import { move } from './collision.js';
export class Player {
  constructor(camera) {
    this.camera=camera; camera.rotation.order='YXZ';
    this.radius=C.player.radius; this.height=C.player.height;
    this.keys=new Set();
  }
  reset(level) {
    [this.x,this.z]=level.spawn;
    this.yaw=0; this.pitch=0; this.hp=C.health; this.cool=0; this.kick=0;
    this.item='gun'; this.ammo=level.ammo ?? C.weapon.ammo;
    this.keys.clear(); this.sync();
  }
  sync() {
    this.camera.position.set(this.x,C.player.eye,this.z);
    this.camera.rotation.set(this.pitch,this.yaw,0,'YXZ');
  }
  look(dx,dy,sense) {
    const k=C.player.mouse*sense;
    this.yaw-=dx*k;
    this.pitch=Math.max(-C.player.pitch,Math.min(C.player.pitch,this.pitch-dy*k));
    this.sync();
    return Math.hypot(dx,dy)*k;
  }
  walk(dt,boxes) {
    const a=+this.keys.has('KeyD')-this.keys.has('KeyA');
    const b=+this.keys.has('KeyW')-this.keys.has('KeyS');
    if (!a && !b) return 0;
    const s=C.player.speed*dt/Math.hypot(a,b), x=this.x,z=this.z;
    const sin=Math.sin(this.yaw), cos=Math.cos(this.yaw);
    move(this,(a*cos-b*sin)*s,(-a*sin-b*cos)*s,boxes); this.sync();
    return Math.min(1,Math.hypot(this.x-x,this.z-z)/(C.player.speed*dt));
  }
}
