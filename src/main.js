import * as T from 'three';
import { C } from './config.js';
import { campaign,levels } from './levels.js';
import { Player } from './player.js';
import { WorldClock } from './time.js';
import { Arena } from './combat.js';
import { equipment,part } from './art.js';
import { audio } from './audio.js';
import { $,interfaceFor } from './ui.js';
const canvas=$('field'), scene=new T.Scene(), camera=new T.PerspectiveCamera(C.ui.fov[3],1,0.045,75);
let renderer;
try { renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'}); }
catch(error) {
  $('message').textContent='WebGL 2 no está disponible. Activa la aceleración gráfica y recarga.';
  $('primary').disabled=true; throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio,C.pixelRatio));
scene.background=new T.Color(0xdde4e2);
scene.add(new T.HemisphereLight(0xfffaf1,0xd1dbdf,2.25));
const sun=new T.DirectionalLight(0xfff4e5,2.15); sun.position.set(-5,9,5); scene.add(sun,camera);
const rig=new T.Group(); camera.add(rig);
const gun=equipment(rig,'gun'), core=equipment(rig,'core');
part(rig,'slate',-0.015,-0.12,0.08,0.115,0.12,0.21);
rig.position.set(0.27,-0.22,-0.42);
const player=new Player(camera), clock=new WorldClock(), sound=audio();
let mode='menu', index=0, arena, frameId=0,last=0,bank=0,display=0;
let elapsed=0,frames=0,debug=false,needsRender=true,wantsLock=false;
const ui=interfaceFor(i=>load(i,'menu'),()=>{
  camera.fov=ui.values.fov; camera.updateProjectionMatrix();
  sound.volume(ui.values.volume); needsRender=true;
});
function state(next,ending) {
  mode=next; player.keys.clear(); bank=0; last=0; needsRender=true;
  rig.visible=next!=='menu'; ui.screen(next,index,ending);
  if(next!=='play') {
    wantsLock=false;
    if(document.pointerLockElement===canvas) document.exitPointerLock();
  }
}
function load(i,next) {
  arena?.dispose(); index=i; player.reset(levels[i]); clock.reset(); elapsed=0;
  arena=new Arena(scene,levels[i],i,player,sound.play);
  if(next==='menu') {
    const level=levels[i];
    if(i===0) { camera.position.set(4.3,1.55,5.3); camera.lookAt(-2.9,1.15,-3.5); }
    else { camera.position.set(player.x,1.8,player.z); camera.lookAt(0,1.4,-level.depth/4); }
  }
  state(next); view();
}
function view() {
  gun.visible=player.item==='gun'; core.visible=player.item==='core';
  rig.position.z=-0.42+player.kick; rig.rotation.x=player.kick;
}
function enter() {
  if(wantsLock) return;
  if(mode==='epilogue') { load(0,'menu'); return; }
  if(mode==='won') {
    if(index===levels.length-1) state('epilogue',campaign.endings[0]);
    else load(index+1,'menu');
    return;
  }
  sound.open(ui.values.volume);
  const previous=mode;
  if(previous==='menu'||previous==='dead') load(index,'paused');
  wantsLock=true;
  try {
    const result=canvas.requestPointerLock();
    if(result && result.catch) result.catch(lockFailed);
  } catch { lockFailed(); }
}
function lockFailed() {
  if(!wantsLock) return;
  wantsLock=false; $('message').textContent='El navegador no capturó el mouse. Haz clic en Reanudar.';
}
document.addEventListener('pointerlockerror',lockFailed);
document.addEventListener('pointerlockchange',()=>{
  if(document.pointerLockElement===canvas) {
    if(wantsLock && !document.hidden) { wantsLock=false; state('play'); }
    else document.exitPointerLock();
  } else if(mode==='play') state('paused');
});
$('alternate').onclick=()=>{
  if(mode==='won' && index===levels.length-1) state('epilogue',campaign.endings[1]);
};
$('primary').onclick=enter; $('home').onclick=()=>load(0,'menu');
function act(key) {
  if(mode==='play' && arena.action(key)) { clock.action(); view(); }
}
canvas.addEventListener('mousedown',e=>{ if(e.button===0) act('shot'); });
document.addEventListener('mousemove',e=>{
  if(mode==='play') clock.look(player.look(e.movementX,e.movementY,ui.values.sense));
});
document.addEventListener('keydown',e=>{
  if(e.code==='F3') { e.preventDefault(); if(!e.repeat) { debug=!debug; $('debug').hidden=!debug; } return; }
  if(e.repeat) return;
  if(e.code==='KeyR' && mode!=='menu') {
    if(mode==='play') load(index,'play');
    else if(!wantsLock) { load(index,'paused'); enter(); }
    return;
  }
  if(mode!=='play') return;
  player.keys.add(e.code);
  if(e.code==='KeyP'||e.code==='Escape') state('paused');
  else if(e.code==='KeyE') act('take');
  else if(e.code==='KeyQ') act('throw');
  else if(e.code==='KeyF') act('punch');
});
document.addEventListener('keyup',e=>player.keys.delete(e.code));
function resize() {
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight,false); needsRender=true;
}
function pause() { if(mode==='play'||wantsLock) state('paused'); }
window.addEventListener('blur',pause);
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden) { pause(); cancelAnimationFrame(frameId); frameId=0; }
  else { last=0; needsRender=true; if(!frameId) frameId=requestAnimationFrame(frame); }
});
function frame(now) {
  if(document.hidden) { frameId=0; return; }
  const real=last?(now-last)/1000:0; last=now;
  if(mode==='play') {
    bank+=Math.min(real,C.maxFrame);
    while(bank>=C.step && mode==='play') {
      bank-=C.step;
      const dt=clock.step(player.walk(C.step,arena.boxes),C.step);
      arena.tick(dt); elapsed+=dt;
      if(player.hp<=0 || arena.remaining===0) {
        const dead=player.hp<=0;
        if(!dead && levels[index].knockSignal) sound.knockSignal();
        else sound.play(dead?'loss':'win');
        state(dead?'dead':'won');
      }
    }
    view(); needsRender=true;
  }
  if(needsRender) { renderer.render(scene,camera); needsRender=false; }
  display+=real; frames++;
  if(display>=C.ui.interval) {
    if(mode==='play') ui.hud(arena,clock,elapsed<C.ui.tipTime?levels[index].tip:'');
    if(debug) {
      let states='';
      for(let i=0;i<arena.agents.length;i++) {
        const a=arena.agents[i]; states+=(i?' · ':'')+(a.hp>0?a.state:'—');
      }
      $('debug').textContent='FPS '+Math.round(frames/display)+'  ×'+clock.scale.toFixed(2)+
      '\n'+mode+' / '+renderer.info.render.calls+' draw calls\n'+states;
    }
    display=0; frames=0;
  }
  frameId=requestAnimationFrame(frame);
}
resize(); load(0,'menu');
if(!document.hidden) frameId=requestAnimationFrame(frame);
