import { C } from './config.js';
import { campaign,levels } from './levels.js';
export const $=id=>document.getElementById(id);
const roomName=i=>String(i+1).padStart(2,'0')+' / '+levels[i].name;
export function interfaceFor(select,change) {
  const values={},tabs=[],meter=$('meter');
  let lastCount=-1,lastHand='',lastHint='',lastMeter=-1;
  levels.forEach((l,i)=>{
    const b=document.createElement('button'); b.textContent=roomName(i);
    b.onclick=()=>select(i); $('rooms').append(b); tabs.push(b);
  });
  for(const key of ['sense','volume','fov']) {
    const el=$(key), [min,max,step,v]=C.ui[key];
    el.min=min; el.max=max; el.step=step; el.value=v;
    function apply() {
      values[key]=Number(el.value); el.nextElementSibling.value=el.value;
    }
    apply(); el.oninput=()=>{apply();change();};
  }
  $('settings').onclick=()=>{ $('options').hidden=!$('options').hidden; };
  return {
    values,
    screen(mode,i,ending) {
      const level=levels[i], menu=mode==='menu', play=mode==='play';
      const won=mode==='won', finalChoice=won && i===levels.length-1;
      const epilogue=mode==='epilogue';
      $('panel').hidden=play; $('hud').hidden=!play; $('plate').hidden=!menu;
      $('selector').hidden=!menu; $('selector').open=false;
      $('home').hidden=menu || epilogue; $('options').hidden=true;
      $('journal').hidden=!menu && !won && !epilogue;
      $('alternate').hidden=!finalChoice;
      $('alternate').textContent=campaign.endings[1].action;
      $('roomListLabel').textContent='Elegir capítulo · '+(i+1)+' de '+levels.length;
      $('kicker').textContent=epilogue?'EPÍLOGO':level.act.toUpperCase()+' / '+roomName(i);
      let title='En pausa.', message='La simulación está detenida.', action='Reanudar';
      let source='',passage='';
      if(menu) {
        title='STILL<span>POINT</span>'; message=campaign.name;
        source='Capítulo '+(i+1)+' · '+level.name; passage=level.brief;
        action='Entrar a '+level.name;
      } else if(won) {
        title=finalChoice?'Los seis.':'Sala libre.'; message=level.name;
        source=level.record; passage=level.discovery;
        action=finalChoice?campaign.endings[0].action:'Continuar a '+levels[i+1].name;
      } else if(epilogue) {
        title=ending.title; message=campaign.name; source='Después del dique';
        passage=ending.text; action='Volver al inicio';
      } else if(mode==='dead') {
        title='Sin pulso.'; message='Pulsa R para reintentar este encuentro.'; action='Reintentar';
      }
      $('title').innerHTML=title; $('message').textContent=message;
      $('source').textContent=source; $('passage').textContent=passage;
      $('primary').innerHTML=action+' <b>↗</b>';
      $('room').textContent=roomName(i); $('plateName').textContent=roomName(i);
      tabs.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
      if(!play) $('panel').scrollTop=0;
    },
    hud(arena,clock,tip) {
      const p=arena.player;
      if(lastCount!==arena.remaining) {
        lastCount=arena.remaining; $('count').textContent=lastCount+' EN PIE';
      }
      const item=p.item==='gun'?'PISTOLA / '+p.ammo:p.item==='core'?'NÚCLEO':'MANOS';
      if(item!==lastHand) { lastHand=item; $('hand').textContent=item; }
      const s=arena.nearest();
      const pickup=s?(s.type==='gun'?'E · Recoger pistola':'E · Recoger núcleo'):'';
      const hint=tip && pickup?tip+'　/　'+pickup:tip || pickup;
      if(hint!==lastHint) { lastHint=hint; $('hint').textContent=hint; }
      const n=Math.round(clock.scale*100); if(n!==lastMeter) { lastMeter=n; meter.value=n; }
    }
  };
}
