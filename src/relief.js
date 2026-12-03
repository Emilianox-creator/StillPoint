// Relieves sobre el muro de fondo. Comparten los lotes de geometría estática.
export function wallRelief(motif,width,depth,block) {
  const cx=width/4, z=-depth/2;
  function bar(x,y,w,h,color='steel') {
    block(color,cx+x,y,z+0.055,w,h,0.055);
  }
  switch(motif) {
    case 'bell':
      bar(0,2.1,1.1,0.8,'slate');
      for(let i=0;i<4;i++) block('mist',cx,1.93+i*0.12,z+0.09,0.7,0.035,0.03);
      break;
    case 'weights':
      for(let i=0;i<3;i++) { bar(i*0.55,3.4,0.04,2.2); bar(i*0.55,2.4-i*0.2,0.33,0.65,'slate'); }
      break;
    case 'clock':
      bar(0,2.5,0.06,1.35); bar(0.37,1.85,0.8,0.07,'slate');
      for(let i=0;i<12;i++) bar(Math.sin(i*Math.PI/6),2.35+Math.cos(i*Math.PI/6),0.1,0.1);
      break;
    case 'gauge':
      for(let i=0;i<12;i++) bar(0,0.6+i*0.28,i%3===0?1.7:0.65,0.055);
      break;
    case 'reels':
      for(const x of [-0.8,0.8]) {
        for(let i=0;i<8;i++) bar(x+0.45*Math.cos(i*Math.PI/4),2.8+0.45*Math.sin(i*Math.PI/4),0.22,0.22);
        bar(x,2.8,0.14,0.14,'slate');
      }
      bar(0,2.36,1.6,0.045); break;
    case 'circuit':
      for(let i=0;i<4;i++) { bar(0,1.6+i*0.37,3.3,0.055); bar(-1+i*0.7,2.15,0.08,1.6,'slate'); }
      break;
    case 'windows':
      for(let i=0;i<6;i++) {
        const x=(i%3-1)*0.95,y=1.9+Math.floor(i/3)*0.85;
        bar(x,y,0.77,0.62,'slate');
        block('cold',cx+x,y,z+0.1,0.58,0.42,0.04);
      }
      break;
    case 'gate':
      bar(-1.25,1.6,0.16,3.2,'slate'); bar(1.25,1.6,0.16,3.2,'slate');
      bar(0,3.2,2.65,0.16,'slate');
      for(let i=0;i<8;i++) bar(0,0.28+i*0.37,2.3,0.12);
      break;
  }
}
