const tones={
  shot:['sawtooth',188,42,0.105], enemy:['square',104,38,0.12],
  break:['triangle',530,60,0.15], swing:['triangle',180,48,0.09],
  knock:['triangle',670,195,0.11], take:['sine',440,660,0.085], win:['sine',390,780,0.27], loss:['triangle',145,36,0.3]
};
export function audio() {
  let ctx,master;
  return {
    open(volume) {
      const Audio=window.AudioContext || window.webkitAudioContext;
      if(!Audio) return;
      if(!ctx) { ctx=new Audio(); master=ctx.createGain(); master.connect(ctx.destination); }
      master.gain.value=volume; ctx.resume().catch(()=>{});
    },
    volume(v) { if(master) master.gain.value=v; },
    knockSignal() {
      for(const delay of [0,0.21,0.9]) this.play('knock',delay);
    },
    play(name,delay=0) {
      if(!ctx || ctx.state!=='running') return;
      const [wave,a,b,length]=tones[name], t=ctx.currentTime+delay;
      const osc=ctx.createOscillator(), env=ctx.createGain();
      osc.type=wave; osc.frequency.setValueAtTime(a,t);
      osc.frequency.exponentialRampToValueAtTime(b,t+length);
      env.gain.setValueAtTime(0.001,t); env.gain.exponentialRampToValueAtTime(0.14,t+0.004);
      env.gain.exponentialRampToValueAtTime(0.001,t+length);
      osc.connect(env); env.connect(master); osc.onended=()=>{osc.disconnect();env.disconnect();};
      osc.start(t); osc.stop(t+length);
    }
  };
}
