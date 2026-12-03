/* Sprites de Salvaje en pixel art detallado: 40x48, capas (cuerpo, instrumento, manos) con contorno */
(function(){
const OUT='#120d0b',WW=40,HH=48;
function shade(hex,a){let n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const t=a>0?255:0,f=Math.abs(a);r=Math.round(r+(t-r)*f);g=Math.round(g+(t-g)*f);b=Math.round(b+(t-b)*f);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function hsh(x,y){let h=(x*374761393+y*668265263)>>>0;h=Math.imul(h^(h>>>13),1274126177)>>>0;return (h&1023)/1023}
function Grid(w=WW,h=HH){const g=[];for(let y=0;y<h;y++)g.push(new Array(w).fill(null));return g}
function api(g){
 const gw=g[0].length,gh=g.length;const P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&x<gw&&y>=0&&y<gh)g[y][x]=c};
 const R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};
 const Ln=(x0,y0,x1,y1,w,c)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2)+1;for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;R(Math.round(x-(w-1)/2),Math.round(y-(w-1)/2),w,w,c)}};
 const E=(cx,cy,rx,ry,c,f)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1){const col=f?f(x,y,d):c;if(col)P(x,y,col)}}};
 return{P,R,Ln,E,g};
}
function outline(g){const add=[],gh=g.length,gw=g[0].length;for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){if(g[y][x])continue;if((g[y][x+1])||(g[y][x-1])||(g[y+1]&&g[y+1][x])||(g[y-1]&&g[y-1][x]))add.push([x,y])}add.forEach(([x,y])=>g[y][x]=OUT);return g}

/* ---------- pelo ---------- */
const HAIR={
 rizos(a,H){const Hl=shade(H,.3),Hd=shade(H,-.32),tex=(x,y)=>{if(x>=15&&x<=24&&y>=8)return null;const n=hsh(x,y);return n<.22?Hl:n>.72?Hd:H};
  a.E(20,5,9,5,null,tex);a.E(13.5,10,2.8,5,null,tex);a.E(26.5,10,2.8,5,null,tex);
  [[13,3,2.5],[17,1,2.6],[22,1,2.6],[26,3,2.5],[11,7,2],[29,7,2],[11,13,1.8],[29,13,1.8],[19.5,0,2]].forEach(([x,y,r])=>a.E(x,y,r,r*.9,null,tex));
  [[16,8,Hd],[17,9,H],[16,9,Hl],[22,8,H],[23,9,Hd],[24,8,Hl]].forEach(([x,y,c])=>a.P(x,y,c))},
 lado(a,H){const Hl=shade(H,.25),Hd=shade(H,-.3),f=shade(H,.18);a.R(14,3,11,4,H);a.E(22,3,6,3,H);a.R(15,2,6,1,H);a.Ln(17,6,26,7,1,H);a.R(25,6,2,3,H);
  a.R(13,5,1,6,f);a.R(14,7,1,2,H);[[17,3],[19,2],[21,2],[23,3],[20,4]].forEach(([x,y])=>a.P(x,y,Hl));[[25,4],[26,5],[22,6]].forEach(([x,y])=>a.P(x,y,Hd))},
 corto(a,H,sk){const Hl=shade(H,.22),f=mix(H,sk,.55);a.R(14,2,12,4,H);a.R(15,1,10,1,H);a.R(12,5,2,6,f);a.R(26,5,2,6,shade(f,-.12));a.R(14,6,1,2,f);a.R(25,6,1,2,f);
  [[17,2],[19,1],[21,2],[23,2]].forEach(([x,y])=>a.P(x,y,Hl))},
 tupe(a,H,sk){const Hl=shade(H,.25),f=mix(H,sk,.45);a.R(14,2,12,4,H);a.E(20,1,6,2.5,H);a.R(16,-1,7,1,H);a.R(12,5,2,6,f);a.R(26,5,2,5,shade(f,-.12));a.R(14,6,2,1,H);
  [[17,0],[18,1],[19,0],[20,1],[21,0],[16,2],[22,2]].forEach(([x,y])=>a.P(x,y,Hl))},
 melena(a,H){const Hl=shade(H,.25),Hd=shade(H,-.3);a.R(13,2,14,5,H);a.R(15,1,10,1,H);a.E(20,3,7.5,3,H);
  a.R(14,6,12,2,H);a.R(17,8,9,1,H);a.R(21,9,5,1,Hd);a.P(15,8,H);a.P(16,8,H);
  a.R(12,6,3,12,H);a.R(25,6,3,12,Hd);a.R(11,8,1,8,H);a.R(28,8,1,8,Hd);
  [[12,18],[14,18],[11,16],[25,18],[27,18],[28,16]].forEach(([x,y])=>a.P(x,y,x<20?H:Hd));
  [[16,3],[18,2],[23,4],[12,9],[13,13],[16,6],[19,7],[22,8],[20,2]].forEach(([x,y])=>a.P(x,y,Hl));[[24,7],[25,9],[14,4]].forEach(([x,y])=>a.P(x,y,Hd))},
 pincho(a,H){const Hl=shade(H,.35);a.R(14,2,12,4,H);a.R(13,5,1,4,shade(H,.2));a.R(26,5,1,4,shade(H,.1));a.R(14,6,2,1,H);
  [[14,1],[16,0],[16,1],[18,1],[19,0],[21,1],[22,0],[24,1],[25,2],[20,-1]].forEach(([x,y])=>a.P(x,y,H));[[17,2],[21,2],[23,3],[19,3]].forEach(([x,y])=>a.P(x,y,Hl))}
};
function mix(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);const r=Math.round((A>>16)*(1-t)+(B>>16)*t),g=Math.round((A>>8&255)*(1-t)+(B>>8&255)*t),bb=Math.round((A&255)*(1-t)+(B&255)*t);return '#'+((1<<24)+(r<<16)+(g<<8)+bb).toString(16).slice(1)}
const BEARD={
 full(a,B,o){const Bl=shade(B,.22),Bd=shade(B,-.25),l=o.L,r=o.R;a.R(l,12,2,7,B);a.R(r-1,12,2,7,Bd);a.R(l+1,17,r-l-1,3,B);a.R(l+2,20,r-l-3,1,B);a.R(17,15,6,1,B);a.P(16,16,B);a.P(23,16,B);
  if(o.long){a.R(l+1,20,r-l-1,1,B);a.R(l+2,21,r-l-3,1,B);a.R(l+3,22,r-l-5,1,Bd)}a.R(18,16,4,1,'#4a2420');a.R(18,17,4,1,shade(B,.08));[[l+1,18],[19,19],[22,18],[l,14],[20,20]].forEach(([x,y])=>a.P(x,y,Bl))},
 stubble(a,B,o,sk){const st=mix(sk,B,o.soft?.22:.42),st2=mix(sk,B,o.soft?.34:.58),l=o.L,r=o.R;for(let y=13;y<=19;y++)for(let x=l;x<=r;x++){const edge=(x<=l+1||x>=r-1)||y>=17;if(edge)a.P(x,y,hsh(x,y)<.4?st2:st)}
  a.R(17,15,6,1,st2);a.R(18,16,4,1,'#7a3430');a.R(17,20,6,1,st)},
 goatee(a,B,o,sk){const st=mix(sk,B,.4);a.R(17,15,6,1,B);a.R(18,18,4,2,B);a.R(19,20,2,1,B);a.R(o.L,14,1,4,st);a.R(o.R,14,1,4,st)}
};
/* ---------- poses (hombro, codo, muñeca) ---------- */
const POSE={
 down:{L:[[12,24],[11,29],[12,33]],R:[[28,24],[29,29],[28,33]]},
 gtr:{L:[[12,24],[11,29],[14,33]],R:[[28,24],[30,28],[32,24]]},
 sax:{L:[[12,24],[12,30],[17,33]],R:[[28,24],[29,28],[23,27]]},
 drum:{L:[[12,24],[8,26],[8,20]],R:[[28,24],[32,26],[32,20]]},
 mic:{L:[[12,24],[11,29],[12,33]],R:[[28,24],[30,28],[25,19]]},
 cheer:{L:[[12,24],[9,21],[9,15]],R:[[28,24],[31,21],[31,15]]}
};
const FPOSE={
 guard:{L:[[12,24],[10,29],[15,25]],R:[[28,24],[31,28],[27,22]]},
 guard2:{L:[[12,24],[10,30],[15,26]],R:[[28,24],[31,29],[27,23]]},
 punch:{L:[[12,24],[10,29],[15,25]],R:[[28,24],[33,24],[38,23]]},
 block:{L:[[12,24],[17,29],[23,21]],R:[[28,24],[25,29],[20,19]]},
 hit:{L:[[12,24],[8,22],[6,17]],R:[[28,24],[32,22],[34,17]]},
 special:{L:[[12,24],[19,27],[28,26]],R:[[28,24],[33,26],[37,24]]},
 win:{L:[[12,24],[9,20],[9,13]],R:[[28,24],[31,20],[31,13]]}
};
/* ---------- instrumentos ---------- */
const INST={
 gtr(a){const c='#1f3a7a',cl='#3e62b8',cd='#122248';a.E(17,35,7,4.6,null,(x,y)=>x>20?cd:(y<33?cl:c));a.P(13,33,'#8fb0ff');a.R(15,34,2,3,'#d0d0d0');a.R(19,34,2,3,'#d0d0d0');a.R(12,35,2,2,'#888');
  a.Ln(22,33,36,21,2,'#e9c88f');[[26,29],[29,27],[32,24]].forEach(([x,y])=>a.P(x,y,'#fff'));a.Ln(36,21,38,17,2,'#2a2a2a')},
 strat(a){a.E(17,35,7.5,4.8,null,(x,y,d)=>d<.4?'#f0b040':d<.75?'#b5331c':'#3a120a');a.E(16,36,4,2.6,'#f1ead9');a.R(14,34,1,3,'#222');a.R(17,34,1,3,'#222');a.R(19,35,1,2,'#222');
  a.Ln(22,33,36,21,2,'#e9c88f');a.Ln(36,21,38,16,2,'#e9c88f');a.P(37,17,'#bbb');a.P(38,19,'#bbb')},
 bass(a){a.E(16,36,8,5,null,(x,y)=>x<12||y<33?'#3a3a3a':'#141414');a.R(15,34,3,4,'#000');a.R(19,35,2,3,'#000');a.R(12,36,2,2,'#777');
  a.Ln(23,34,38,20,2,'#a86a3a');[[27,30],[31,27],[35,23]].forEach(([x,y])=>a.P(x,y,'#e9c88f'));a.Ln(38,20,39,15,2,'#141414')},
 sax(a){const G='#d6ad4f',Gd='#9c7a2c',Gl='#f5dc8a';a.Ln(20,17,23,21,1,'#1a1a1a');a.Ln(23,21,23,35,3,G);a.Ln(24,22,24,35,1,Gd);a.Ln(22,22,22,34,1,Gl);
  a.Ln(23,36,20,39,3,G);a.Ln(20,39,16,38,3,G);a.Ln(16,38,14,31,4,G);a.R(11,29,7,2,G);a.R(12,29,5,1,Gd);a.P(12,31,Gl);
  [[22,25],[22,28],[22,31]].forEach(([x,y])=>{a.P(x,y,'#fff7d6');a.P(x+1,y,Gd)})},
 drum(a){a.Ln(8,19,4,8,1,'#e8d3a8');a.P(4,7,'#fff');a.Ln(32,19,36,8,1,'#e8d3a8');a.P(36,7,'#fff')},
 mic(a){a.Ln(26,30,25,21,1,'#151515');a.Ln(24,20,22,18,2,'#151515');a.E(21,16,1.8,1.8,'#9a9a9a');a.P(20,15,'#dedede');a.P(21,17,'#6a6a6a')}
};
/* ---------- iconos grandes de instrumento ---------- */
const ICO={
 gtr(a){ICO._gtr(a,'#1f3a7a','#3e62b8','#122248',false)},
 strat(a){ICO._gtr(a,null,null,null,true)},
 _gtr(a,c,cl,cd,strat){
  const body=strat?((x,y,d)=>d<.35?'#f0b040':d<.7?'#c0421c':'#3a120a'):((x,y)=>x>23?cd:(x<17&&y<36?cl:c));
  a.E(20,37,11,9,null,body);a.E(14,29,4.5,5,null,body);a.E(26,30,4,4.5,null,body);
  if(strat){a.E(18,38,6,5,'#f1ead9');a.E(15,31,2.5,3,'#f1ead9')}
  a.R(19,8,3,24,'#e9c88f');a.R(21,8,1,24,'#c9a46a');[11,15,19,23].forEach(y=>a.P(20,y,strat?'#222':'#fff'));
  for(let y=10;y<30;y+=3)a.R(19,y,3,1,'#9a8a6a');
  if(strat){a.R(19,1,5,8,'#e9c88f');a.R(23,1,1,8,'#c9a46a');[2,4,6].forEach(y=>{a.P(24,y,'#ccc');a.P(25,y,'#999')});[3,5,7].forEach(y=>a.P(24,y,'#ccc'))}
  else{a.R(18,1,5,8,'#222');[2,5].forEach(y=>{a.P(17,y,'#ccc');a.P(23,y,'#ccc')});a.P(17,8,'#ccc');a.P(23,8,'#ccc')}
  a.R(15,33,11,2,'#1a1a1a');a.R(16,33,9,1,'#c9c9c9');a.R(15,38,11,2,'#1a1a1a');a.R(16,38,9,1,'#c9c9c9');a.R(16,42,9,2,'#888');
  a.P(26,40,'#e0c060');a.P(27,42,'#e0c060');a.P(28,38,'#e0c060')},
 bass(a){const b=(x,y)=>x<14||y<32?'#3a3a3a':'#121212';a.E(20,38,11,8.5,null,b);a.E(14,30,4,6,null,b);a.E(26,32,3.5,4,null,b);
  a.R(19,6,3,27,'#a86a3a');a.R(21,6,1,27,'#7a4a24');[12,17,22,27].forEach(y=>a.P(20,y,'#e9c88f'));
  a.R(17,0,7,7,'#151515');[1,3,5].forEach(y=>a.P(16,y,'#ccc'));[2,4].forEach(y=>a.P(24,y,'#ccc'));
  a.R(15,35,11,3,'#000');a.R(16,36,9,1,'#555');a.R(16,41,9,2,'#999');a.P(27,41,'#ccc');a.P(28,38,'#ccc')},
 sax(a){const G='#d6ad4f',Gd='#9c7a2c',Gl='#f5dc8a';
  a.Ln(12,5,17,4,2,'#151515');a.Ln(17,4,22,7,3,G);a.Ln(22,7,24,12,3,G);
  a.R(22,12,5,24,G);a.R(26,12,1,24,Gd);a.R(22,12,1,24,Gl);
  a.E(19,38,7,5,null,(x,y)=>y<37?null:G);a.R(12,36,4,3,G);
  a.Ln(14,36,12,24,5,G);a.Ln(15,36,13,24,1,Gl);a.R(7,20,12,4,G);a.R(8,20,10,1,Gd);a.R(9,21,8,2,'#7a5a1c');
  [[24,15],[24,19],[24,23],[24,27],[24,31]].forEach(([x,y])=>{a.R(x,y,2,2,'#fff7d6');a.P(x+2,y,Gd)});[[13,29],[13,33]].forEach(([x,y])=>a.R(x,y,2,2,'#fff7d6'))},
 drum(a){a.R(6,28,29,12,'#b3262b');a.R(6,28,29,2,'#d8d8d8');a.R(6,38,29,2,'#d8d8d8');for(let x=8;x<34;x+=6){a.R(x,30,2,8,'#e0e0e0')}a.R(6,30,3,8,'#7a1a1a');a.R(32,30,3,8,'#7a1a1a');
  a.E(20.5,28,14.5,4.5,'#f1ead9');a.E(20.5,28,12,3.2,'#fffaf0');
  a.Ln(5,6,27,26,2,'#e8d3a8');a.Ln(35,6,13,26,2,'#d9bf8a');a.R(4,5,3,3,'#fff');a.R(34,5,3,3,'#fff')},
 mic(a){a.E(20,13,8,10,'#b8b8b8');for(let y=5;y<23;y+=3)a.R(13,y,15,1,'#7a7a7a');for(let x=15;x<27;x+=3)a.R(x,4,1,19,'#8a8a8a');a.E(17,9,2,3,'#f0f0f0');
  a.R(14,22,13,3,'#d8261d');a.R(14,22,13,1,'#ff6b62');
  a.R(16,25,9,4,'#1a1a1a');a.R(17,29,7,8,'#1a1a1a');a.R(18,37,5,6,'#1a1a1a');a.R(17,25,1,16,'#3a3a3a');a.R(19,43,3,4,'#444')}
};
/* ---------- miembros ---------- */
const S={
 nico:{skin:'#f2c6a4',hair:'#a8693a',brow:'#8c5530',beard:'#94552c',bt:'full',long:1,eye:'#5a7fa8',longface:1,hl:'rizos',shirt:'#e3dfc6',sleeve:'short',pants:'#1b1b1b',shoes:'#2b2b2b',sole:'#d9d2c3',it:'gtr',strap:'#2a2a2a',
  torso(a,T,Td,Tl){a.R(18,22,4,13,'#fbfaf5');a.R(21,22,1,13,'#e6e1d6');a.R(16,22,2,3,Tl);a.R(22,22,2,3,Tl);a.P(17,25,Td);a.P(22,25,Td)}},
 adri:{skin:'#ecbc98',hair:'#3a2a1f',beard:'#3a2a1f',bt:'stubble',soft:1,sleepy:1,hl:'lado',shirt:'#9db497',sleeve:'long',pants:'#2d3340',shoes:'#1a1a1a',sole:'#3a3a3a',it:'sax',
  torso(a,T,Td,Tl){a.R(20,24,1,11,Td);[25,28,31,34].forEach(y=>a.P(19,y,'#4e6a49'));a.R(17,22,2,2,Tl);a.R(21,22,2,2,Tl);a.R(18,22,1,1,'#e9b48f')}},
 david:{skin:'#e8b08a',hair:'#22170f',beard:'#22170f',bt:'stubble',wide:1,hl:'corto',shirt:'#232323',sleeve:'short',pants:'#2f3f5a',shoes:'#111',sole:'#e8e2d4',it:'drum',
  torso(a){a.E(17,27,1.6,1.6,'#d8261d');a.R(17,22,6,1,'#3a3a3a')}},
 jorge:{skin:'#f0c2a0',hair:'#2a1c14',beard:'#22160f',bt:'full',wide:1,thickbrow:1,hl:'tupe',shirt:'#2c2c2c',sleeve:'long',pants:'#262626',shoes:'#6b4a33',sole:'#3a2a20',it:'bass',strap:'#7a7a7a',stripes:1,
  torso(a){a.R(18,20,4,15,'#0e0e0e');a.R(17,20,1,2,'#0e0e0e');a.R(22,20,1,2,'#0e0e0e');a.R(16,22,2,6,'#4a4a4a');a.R(22,22,2,6,'#3a3a3a');a.R(17,28,1,7,'#8a8a8a');a.R(22,28,1,7,'#6a6a6a')}},
 richard:{skin:'#efc4a2',hair:'#4e3424',hl:'melena',shirt:'#b3262b',sleeve:'short',pants:'#1e1e1e',shoes:'#1a1a1a',sole:'#d9d2c3',it:'mic',
  torso(a){a.R(18,22,4,13,'#ffffff');a.R(21,22,1,13,'#e8e8e8');a.R(16,22,1,13,'#1d2a4a');a.R(17,22,1,13,'#efe6d2');a.R(22,22,1,13,'#efe6d2');a.R(23,22,1,13,'#1d2a4a')}},
 miguel:{skin:'#ecbc98',hair:'#151312',beard:'#1d1a18',bt:'goatee',thickbrow:1,longface:1,hl:'pincho',shirt:'#ebe0bb',sleeve:'short',pants:'#4a4038',shoes:'#6f6c4a',sole:'#f1ead9',it:'strat',strap:'#6b3a22',pattern:1,earring:1,chain:1,
  torso(a){a.R(19,22,2,3,'#e8b590')}}
};
function build(d,frame,o){o=o||{};
 const layers=[];
 // cuerpo
 const b=api(Grid()),S0=d.skin,Sd=shade(S0,-.2),Sl=shade(S0,.12);
 const Pn=d.pants,Pd=shade(Pn,-.28),O=d.shoes,Os=d.sole||'#d9d2c3';
 if(o.kick){b.R(14,37,6,8,Pn);b.R(19,38,1,7,Pd);b.R(13,45,7,2,O);b.R(13,47,7,1,Os);b.R(20,36,15,6,Pn);b.R(20,40,15,2,Pd);b.R(34,34,5,8,O);b.R(38,34,1,8,Os)}
 else if(o.crouch){b.R(12,40,7,5,Pn);b.R(21,40,7,5,Pn);b.R(11,45,8,2,O);b.R(21,45,8,2,O);b.R(11,47,8,1,Os);b.R(21,47,8,1,Os)}
 else if(!frame){b.R(14,37,6,8,Pn);b.R(20,37,6,8,Pn);b.R(24,37,2,8,Pd);b.R(19,38,1,7,Pd);b.R(13,45,7,2,O);b.R(20,45,7,2,O);b.R(13,47,7,1,Os);b.R(20,47,7,1,Os)}
 else{b.R(13,37,6,8,Pn);b.R(21,37,6,7,Pn);b.R(25,37,2,7,Pd);b.R(18,38,1,7,Pd);b.R(11,45,7,2,O);b.R(22,44,7,2,O);b.R(11,47,7,1,Os);b.R(22,46,7,1,Os)}
 b.P(frame?12:14,45,shade(O,.25));b.P(frame?23:21,frame?44:45,shade(O,.25));
 b.R(14,35,12,2,shade(Pn,-.4));b.P(19,35,'#b8a36a');
 if(d.chain){[[24,37],[25,38],[25,39],[24,40],[23,41]].forEach(([x,y])=>b.P(x,y,'#c9c9c9'))}
 const T=d.shirt,Td=shade(T,-.22),Tl=shade(T,.14);
 b.R(12,22,16,3,T);b.R(13,25,14,10,T);b.R(25,22,3,13,Td);b.R(13,25,1,9,Tl);b.R(12,22,16,1,Tl);
 if(d.torso)d.torso(b,T,Td,Tl);
 b.R(17,20,6,2,Sd);
 const wd=d.wide?1:0,L=14-wd,Rr=25+wd;
 b.R(L+1,4,Rr-L-1,1,S0);b.R(L,5,Rr-L+1,13,S0);b.R(L+1,18,Rr-L-1,1,S0);b.R(L+2,19,Rr-L-3,1,S0);if(d.longface)b.R(17,20,6,1,S0);
 b.R(Rr-1,5,2,13,Sd);b.R(Rr-2,18,2,1,Sd);b.R(Rr-3,19,2,1,Sd);b.R(L,7,1,8,Sl);
 b.R(L-1,10,1,4,S0);b.R(Rr+1,10,1,4,Sd);b.P(L-1,11,Sd);
 const eye=d.eye||'#1a1210';b.R(16,11,2,2,'#f4efe6');b.R(22,11,2,2,'#f4efe6');b.R(17,11,1,2,eye);b.R(22,11,1,2,eye);b.P(17,11,shade(eye,-.3));b.P(22,11,shade(eye,-.3));
 if(d.sleepy){b.R(16,11,2,1,Sd);b.R(22,11,2,1,Sd)}
 const brow=d.brow||d.hair||'#3a2a20';b.R(15,9,3,1,brow);b.R(22,9,3,1,brow);if(d.thickbrow){b.R(15,10,1,1,brow);b.R(16,8,2,1,brow);b.R(22,8,2,1,brow);b.R(24,10,1,1,brow)}
 b.R(19,11,1,3,Sl);b.P(20,13,Sd);b.P(20,14,Sd);b.P(18,15,Sd);b.P(19,15,Sd);b.P(21,15,Sd);b.R(18,16,4,1,shade(S0,-.38));b.R(19,16,2,1,'#7a3430');b.P(19,17,Sd);b.P(20,17,Sd);
 b.P(L+1,14,shade(S0,.05));b.P(Rr-1,14,shade(Sd,-.06));
 HAIR[d.hl](b,d.hair,S0);
 if(d.beard)BEARD[d.bt](b,d.beard,{L,R:Rr,long:d.long,soft:d.soft},S0);
 if(d.earring){[12].forEach(x=>{b.P(x,13,'#e0b84a');b.P(x,14,'#f5d77a');b.P(x,15,'#e0b84a')})}
 if(d.strap&&!o.noInst)b.Ln(12,33,27,22,2,d.strap);
 const pose=o.pose?FPOSE[o.pose]:POSE[d.pose||(['gtr','strat','bass'].includes(d.it)?'gtr':d.it||'down')]||POSE.down;
 const sl=d.sleeve==='long';
 for(const side of ['L','R']){const [s,e,w]=pose[side],sc=T;
  b.Ln(s[0],s[1],e[0],e[1],3,shade(sc,-.25));b.Ln(s[0],s[1],e[0],e[1],2,sc);
  const fc=sl?sc:S0;b.Ln(e[0],e[1],w[0],w[1],3,shade(fc,-.22));b.Ln(e[0],e[1],w[0],w[1],2,fc);
  if(!sl){b.Ln(e[0],e[1],e[0],e[1],3,shade(sc,-.1))}}
 if(d.stripes){b.P(29,25,'#e6e6e6');b.P(29,26,'#e6e6e6');b.P(30,27,'#e6e6e6')}
 if(d.pattern){const fam=new Set([T,Td,Tl,shade(T,-.25),shade(T,-.1)]);for(let y=20;y<36;y++)for(let x=6;x<34;x++){const c=b.g[y][x];if(c&&fam.has(c)){if((x+2*y)%5===0)b.g[y][x]='#8c7b3a';else if((2*x+y)%9===0)b.g[y][x]='#b65a3a'}}}
 layers.push(outline(b.g));
 // instrumento
 if(d.it&&INST[d.it]&&!o.noInst){const i=api(Grid());INST[d.it](i);layers.push(outline(i.g))}
 // manos
 const h=api(Grid());for(const side of ['L','R']){const w=pose[side][2];h.R(w[0]-1,w[1]-1,3,3,S0);h.P(w[0]+1,w[1]+1,Sd);h.P(w[0]-1,w[1]-1,Sl)}
 layers.push(outline(h.g));
 const c=document.createElement('canvas');c.width=WW;c.height=HH;const g=c.getContext('2d');
 for(const L of layers)for(let y=0;y<HH;y++)for(let x=0;x<WW;x++){const col=L[y][x];if(col){g.fillStyle=col;g.fillRect(x,y,1,1)}}
 return c;
}
const CROWD_SHIRTS=['#d8261d','#3d5a80','#e0b84a','#6a994e','#f1ead9','#8e5572','#e07a5f','#4d908e'];
const CROWD_HAIR=['corto','lado','melena','pincho','tupe','rizos'];
const CROWD_SKIN=['#f0c3a0','#d9a07a','#a86b4a','#e8b590','#7a4a30'];
function crowd(i){
 const d={skin:CROWD_SKIN[i%5],hair:['#141414','#5a3a26','#a0602e','#2b1d15','#c9a35a'][i%5],shirt:CROWD_SHIRTS[i%8],sleeve:i%2?'short':'long',pants:['#1e1e1e','#2f3a4d','#3a3a3a'][i%3],shoes:'#111',hl:CROWD_HAIR[(i*7)%6],pose:i%3===0?'cheer':'down'};
 if(i%4===1){d.beard=d.hair;d.bt='stubble'}
 return [build(d,0),build(d,1)];
}

/* ---------- objetos (obstáculos y vehículos) ---------- */
function toCanvas(g){const c=document.createElement('canvas');c.width=g[0].length;c.height=g.length;const x2=c.getContext('2d');for(let y=0;y<g.length;y++)for(let x=0;x<g[0].length;x++){const col=g[y][x];if(col){x2.fillStyle=col;x2.fillRect(x,y,1,1)}}return c}
function prop(w,h,f,noOut){const a=api(Grid(w+2,h+2));f(a);if(!noOut)outline(a.g);return toCanvas(a.g)}
const PROPS={};
PROPS.cono=prop(12,16,a=>{a.R(1,14,11,2,'#2b2b2b');a.R(1,14,11,1,'#4a4a4a');for(let y=1;y<14;y++){const w=2+Math.floor(y*.6);const x0=6-Math.floor(w/2);a.R(x0,y,w+1,1,'#f26b1d');a.P(x0,y,'#ff9a4d');a.P(x0+w,y,'#c24a0d')}
 for(let y of [5,6,10,11]){const w=2+Math.floor(y*.6),x0=6-Math.floor(w/2);a.R(x0,y,w+1,1,'#f4f4f4');a.P(x0+w,y,'#cfcfcf')}a.R(5,0,3,1,'#c24a0d')});
PROPS.valla=prop(24,15,a=>{a.R(2,7,2,8,'#333');a.R(20,7,2,8,'#333');a.R(1,14,4,1,'#222');a.R(19,14,4,1,'#222');
 for(let x=1;x<24;x++)for(let y=2;y<8;y++)a.P(x,y,((x+y)>>2)%2?'#f1ead9':'#d8261d');a.R(1,2,23,1,'#ffffff');a.R(1,7,23,1,'#7a1a14');a.R(2,0,3,2,'#e9a400');a.P(3,0,'#ffe066')});
function dog(f){return prop(20,13,a=>{const B='#9a6534',L='#c48a4e',D='#5e3a1c';a.R(5,4,12,5,B);a.R(5,4,12,1,L);a.R(5,8,12,1,D);a.R(0,1,6,5,B);a.R(0,1,6,1,L);a.R(0,4,2,1,'#2a1a10');a.P(2,2,'#000');a.R(4,0,2,2,D);a.R(5,4,1,2,'#d8261d');
 a.R(17,f?1:2,2,3,B);if(f){a.R(6,9,2,3,B);a.R(14,9,2,3,B);a.R(9,9,2,2,D);a.R(17,9,2,2,D)}else{a.R(8,9,2,3,B);a.R(12,9,2,3,B);a.R(6,9,2,2,D);a.R(15,9,2,2,D)}})}
PROPS.perro=[dog(0),dog(1)];
PROPS.patin=prop(20,20,a=>{a.R(2,16,17,2,'#222');a.R(3,16,15,1,'#555');a.E(3,18.5,1.6,1.6,'#111');a.E(17,18.5,1.6,1.6,'#111');a.P(3,18,'#888');a.P(17,18,'#888');a.Ln(17,16,15,2,1,'#3a3a3a');a.R(12,1,7,2,'#222');a.P(12,1,'#d8261d')});
function car(col){const cl=shade(col,.3),cd=shade(col,-.35);return prop(30,16,a=>{a.R(1,7,29,6,col);a.R(1,7,29,1,cl);a.R(1,12,29,1,cd);a.R(7,2,15,5,col);a.R(7,2,15,1,cl);
 a.R(9,3,5,4,'#14202e');a.R(15,3,6,4,'#14202e');a.R(9,3,5,1,'#7fb0d9');a.R(15,3,6,1,'#7fb0d9');a.P(10,4,'#b8dbf5');a.P(16,4,'#b8dbf5');
 a.R(14,8,1,4,cd);a.R(11,9,2,1,cd);a.R(17,9,2,1,cd);a.R(28,8,2,2,'#fff3c0');a.R(1,8,1,2,'#ff3b30');a.R(26,11,4,1,'#888');a.R(1,11,3,1,'#888');
 [[7,13],[23,13]].forEach(([x,y])=>{a.E(x,y+.5,2.6,2.6,'#111');a.R(x-1,y,2,2,'#9a9a9a');a.P(x-1,y,'#dcdcdc')})})}
PROPS.cars={};['#d8261d','#3d5a80','#e9c46a','#efe8d8','#6a994e','#7b4a8a','#8a8a8a'].forEach(c=>PROPS.cars[c]=car(c));
PROPS.bus=prop(56,17,a=>{const c='#d8261d',cl=shade(c,.3),cd=shade(c,-.35);a.R(1,1,55,13,c);a.R(1,1,55,1,cl);a.R(1,13,55,1,cd);a.R(1,10,55,1,'#efe8d8');
 for(let x=4;x<46;x+=8){a.R(x,3,6,5,'#14202e');a.R(x,3,6,1,'#7fb0d9');a.P(x+1,4,'#b8dbf5')}a.R(48,3,7,6,'#14202e');a.R(48,3,7,1,'#7fb0d9');a.R(47,3,1,9,cd);
 a.R(54,10,2,2,'#fff3c0');a.R(1,9,1,2,'#ff3b30');a.R(20,11,8,2,'#ffd27a');
 [[9,14],[44,14]].forEach(([x,y])=>{a.E(x,y+.5,2.8,2.8,'#111');a.R(x-1,y,2,2,'#9a9a9a')})});
PROPS.gem=['#f1ead9','#d8261d','#e9c46a'].map(c=>prop(22,10,a=>{const cl=shade(c,.45),cd=shade(c,-.4);a.R(2,1,19,9,c);a.R(1,2,21,7,c);a.R(2,1,19,2,cl);a.R(1,8,21,2,cd);a.R(4,2,4,1,'#fff');a.R(9,4,5,3,shade(c,-.2));a.R(10,4,3,1,cl)}));
PROPS.boca=prop(8,10,a=>{a.R(1,1,7,9,'#c43a2a');a.R(1,1,7,1,'#ff6b52');a.R(3,0,3,1,'#c43a2a');a.R(2,4,5,1,'#e0e0e0');a.R(0,9,9,1,'#7a1a14')});
function icon(id){const d=S[id];const i=api(Grid());ICO[d.it](i);outline(i.g);const c=document.createElement('canvas');c.width=WW;c.height=HH;const g=c.getContext('2d');for(let y=0;y<HH;y++)for(let x=0;x<WW;x++){const col=i.g[y][x];if(col){g.fillStyle=col;g.fillRect(x,y,1,1)}}return c}
function fighter(id){const d=S[id],B=(pose,fr,x)=>build(d,fr||0,Object.assign({pose,noInst:true},x||{}));
 return{idle:[B('guard',0),B('guard2',0)],walk:[B('guard',0),B('guard2',1)],punch:B('punch',0),kick:B('guard',0,{kick:1}),block:B('block',0),hit:B('hit',1),special:B('special',0),jump:B('guard',1),crouch:B('guard',0,{crouch:1}),win:[B('win',0),B('win',1)]}}
window.SPR={fighter,props:PROPS,icon,get(id){const d=S[id];return [build(d,0),build(d,1)]},crowd,ids:Object.keys(S)};
})();
