(function(){
const K=0.866;
let ROT=0;const CX=480,CY=570;
function rotN(nx,ny,n=ROT){for(let i=0;i<n;i++){const t=nx;nx=-ny;ny=t}return[nx,ny]}
function rot(x,y,n=ROT){const r=rotN(x-CX,y-CY,n);return[CX+r[0],CY+r[1]]}
const Pv=(x,y,z=0)=>[(x-y)*K,(x+y)*0.5-z];
const P=(x,y,z=0)=>{const r=rot(x,y);return Pv(r[0],r[1],z)};
const kk=(x,y)=>{const r=rot(x,y);return r[0]+r[1]};
function vis(n){const r=rotN(n[0],n[1]);return r[1]===1?'L':r[0]===1?'R':null}
const FACES=(x0,y0,x1,y1)=>[{a:[x0,y1],b:[x1,y1],n:[0,1]},{a:[x1,y0],b:[x1,y1],n:[1,0]},{a:[x0,y0],b:[x1,y0],n:[0,-1]},{a:[x0,y0],b:[x0,y1],n:[-1,0]}];
const pts=a=>a.map(p=>{const q=P(p[0],p[1],p[2]||0);return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' ');
const poly=(a,fill,cls='')=>`<polygon points="${pts(a)}" fill="${fill}"${cls?` class="${cls}"`:''}/>`;
function hex(c){c=c.replace('#','');return[0,2,4].map(i=>parseInt(c.substr(i,2),16))}
function mix(c,d,t){const a=hex(c),b=hex(d);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')}
const lighten=(c,t)=>mix(c,'#ffffff',t), darken=(c,t)=>mix(c,'#0b1410',t);
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};

/* ---------- data (coordinates traced from the hand-made 2D plan, north = up) ---------- */
const B=[
 {n:1,name:'ตึกอุบัติเหตุและฉุกเฉิน (ER)',c:'#36a2e6',p:[[207,292,270,393]],f:2},
 {n:2,name:'ตึกผู้ป่วยนอก (OPD)',c:'#2f68d8',p:[[207,405,287,520]],f:4},
 {n:3,name:'ตึกพวงชมพู',c:'#e0509a',p:[[182,545,290,590]],f:2},
 {n:4,name:'หอผู้ป่วยรักษ์ใจปันสุข',c:'#f2bf22',p:[[208,633,288,670]],f:2},
 {n:5,name:'อาคารพระอาจารย์ทองปาน (เรือรัง)',c:'#c94f5a',p:[[340,178,425,232]],f:2},
 {n:6,name:'ตึกปาริฉัตร',c:'#dc5a2c',p:[[340,325,450,375]],f:2},
 {n:7,name:'ตึก X-ray, ห้องแลป, ICU',c:'#f4b62e',p:[[340,393,418,508],[306,478,340,508,1]],f:3},
 {n:8,name:'ห้องคลอด, ตึกศัลยกรรม',c:'#c94f5a',p:[[332,533,428,592]],f:3},
 {n:9,name:'ตึกกายภาพบำบัด',c:'#dc5a2c',p:[[477,325,555,368]],f:1},
 {n:10,name:'ตึกเหลือง',c:'#f6cd1f',p:[[515,178,628,230]],f:2},
 {n:11,name:'อาคารคลังยา',c:'#e9a325',p:[[457,385,500,415]],f:1},
 {n:12,name:'คลังพัสดุ',c:'#e9a325',p:[[453,462,510,502]],f:1},
 {n:13,name:'ซ่อมบำรุง',c:'#e9a325',p:[[527,462,588,502]],f:1},
 {n:14,name:'โภชนาการ',c:'#efb230',p:[[457,537,510,575]],f:1},
 {n:15,name:'ซักฟอก',c:'#efb230',p:[[530,537,580,575]],f:1},
 {n:16,name:'ห้องฝากครรภ์',c:'#f0b62a',p:[[308,690,360,730]],f:1},
 {n:17,name:'กลุ่มงานอาชีวเวชกรรม, งานเภสัชปฐมภูมิ',c:'#e0492a',p:[[298,748,335,790]],f:1},
 {n:18,name:'องค์กรแพทย์',c:'#cf4b2c',p:[[337,742,380,797]],f:2},
 {n:19,name:'ศูนย์ไตเทียม',c:'#f0ae2a',p:[[382,724,428,797]],f:2},
 {n:20,name:'ตึกหลอดเลือดสมอง (Stroke)',c:'#58b6ea',p:[[430,745,492,792]],f:2},
 {n:21,name:'อาคาร CAPD',c:'#b9781f',p:[[445,612,512,640]],f:1},
 {n:22,name:'หมวดยานพาหนะ',c:'#47a84d',p:[[517,612,583,640]],f:1},
 {n:23,name:'โซน D',c:'#b7bec5',p:[[400,662,433,690]],f:1},
 {n:24,name:'ตึกลีลาวดี',c:'#f0a92a',p:[[445,650,475,695]],f:1},
 {n:25,name:'เครื่องมือแพทย์',c:'#b9781f',p:[[305,612,367,638]],f:1},
 {n:26,name:'จ่ายกลาง',c:'#b9781f',p:[[372,612,430,638]],f:1},
 {n:27,name:'อาคาร CAPD',c:'#58b6ea',p:[[128,738,168,793]],f:1},
 {n:28,name:'อาคารเคมีบำบัด',c:'#4aa6e6',p:[[170,748,224,790],[226,748,285,790]],f:1},
 {n:29,name:'ตึก ร.10',c:'#c94f5a',p:[[407,825,472,875]],f:2},
 {n:30,name:'ตึกแพทย์แผนไทย',c:'#f4c02a',p:[[500,825,588,866]],f:1},
 {n:31,name:'โรงอาหาร',c:'#f4c02a',p:[[135,825,213,880]],f:1},
];
const CAMPUS=[82,165,900,932];

/* ---------- primitives ---------- */
let G=[],OBJ=[],LBL=[];
function slab(x0,y0,x1,y1,top,side,th){ // raised ground tile
  FACES(x0,y0,x1,y1).forEach(f=>{const v=vis(f.n);if(v)G.push(poly([[...f.a,0],[...f.b,0],[...f.b,-th],[...f.a,-th]],v==='L'?side:darken(side,.12)))});
  G.push(poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],top));
}
const rect=(x0,y0,x1,y1,fill,z=0)=>poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],fill);
function road(x0,y0,x1,y1,main){
  G.push(rect(x0,y0,x1,y1,main?'#5f666d':'#cfc8bc'));
  if(main){const h=(x1-x0)>(y1-y0);const s=[];
    if(h){const y=(y0+y1)/2;for(let x=x0+4;x<x1-8;x+=16)s.push(rect(x,y-.7,x+8,y+.7,'#f3f0e6'))}
    else{const x=(x0+x1)/2;for(let y=y0+4;y<y1-8;y+=16)s.push(rect(x-.7,y,x+.7,y+8,'#f3f0e6'))}
    G.push(s.join(''));}
  else{ // curb lines
    G.push(rect(x0,y0,x1,y1,'none'));}
}
function box(x0,y0,x1,y1,z0,h,top,left,right,cls){
  let s='';
  FACES(x0,y0,x1,y1).forEach(f=>{const v=vis(f.n);if(v)s+=poly([[...f.a,z0],[...f.b,z0],[...f.b,z0+h],[...f.a,z0+h]],v==='L'?left:right,cls)});
  return s+poly([[x0,y0,z0+h],[x1,y0,z0+h],[x1,y1,z0+h],[x0,y1,z0+h]],top,cls);
}
function windows(x0,y0,x1,y1,floors,FH){
  let s='';const W='#7ea9cf',Wd='#5f88ad';
  FACES(x0,y0,x1,y1).forEach(f=>{const v=vis(f.n);if(!v)return;
    const L=Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1]),ux=(f.b[0]-f.a[0])/L,uy=(f.b[1]-f.a[1])/L;
    for(let fl=0;fl<floors;fl++){const za=fl*FH+4,zb=za+5.5;
      for(let t=5;t<L-6;t+=9){const p=[f.a[0]+ux*t,f.a[1]+uy*t],q=[p[0]+ux*5,p[1]+uy*5];
        s+=poly([[...p,za],[...q,za],[...q,zb],[...p,zb]],v==='L'?W:Wd)}}
  });
  return s;
}
function hipRoof(x0,y0,x1,y1,z,c){
  const o=2.5;x0-=o;y0-=o;x1+=o;y1+=o;
  const w=x1-x0,d=y1-y0,rh=Math.min(Math.min(w,d)*0.32,18);
  const col=n=>{const r=rotN(n[0],n[1]);return r[1]===1?c:r[0]===1?darken(c,.2):r[1]===-1?lighten(c,.25):lighten(c,.12)};
  let F;
  if(w>=d){const cy=(y0+y1)/2,a=[x0+d/2,cy,z+rh],b=[x1-d/2,cy,z+rh];
    F=[{p:[[x0,y0,z],[x1,y0,z],b,a],n:[0,-1],e:[[x0,y0],[x1,y0]]},{p:[[x0,y0,z],[x0,y1,z],a],n:[-1,0],e:[[x0,y0],[x0,y1]]},
       {p:[[x0,y1,z],[x1,y1,z],b,a],n:[0,1],e:[[x0,y1],[x1,y1]]},{p:[[x1,y0,z],[x1,y1,z],b],n:[1,0],e:[[x1,y0],[x1,y1]]}];
  }else{const cx=(x0+x1)/2,a=[cx,y0+w/2,z+rh],b=[cx,y1-w/2,z+rh];
    F=[{p:[[x0,y0,z],[x1,y0,z],a],n:[0,-1],e:[[x0,y0],[x1,y0]]},{p:[[x0,y0,z],[x0,y1,z],b,a],n:[-1,0],e:[[x0,y0],[x0,y1]]},
       {p:[[x0,y1,z],[x1,y1,z],b],n:[0,1],e:[[x0,y1],[x1,y1]]},{p:[[x1,y0,z],[x1,y1,z],b,a],n:[1,0],e:[[x1,y0],[x1,y1]]}];
  }
  let back='',front='',fas='';
  F.forEach(f=>{const v=vis(f.n),sv=poly(f.p,col(f.n),'stroke');if(v){front+=sv;const[a,b]=f.e;fas+=poly([[...a,z],[...b,z],[...b,z-1.6],[...a,z-1.6]],darken(c,v==='L'?.3:.4))}else back+=sv});
  return {s:back+front+fas,rh};
}
function building(x0,y0,x1,y1,floors,c,low){
  const FH=11,h=floors*FH+3;
  const wl=mix(c,'#fbf6ec',.84),wr=darken(wl,.16);
  let s=box(x0,y0,x1,y1,0,h,wl,wl,wr,'stroke');
  s+=windows(x0,y0,x1,y1,floors,FH);
  // door / base band
  s+=poly([[x0,y1,0],[x1,y1,0],[x1,y1,2],[x0,y1,2]],darken(wl,.25));
  const r=hipRoof(x0,y0,x1,y1,h,c);
  return {s:s+r.s,top:h+r.rh};
}
function shadow(x0,y0,x1,y1,h){const k=h*0.55;
  const a=rot(x0,y0),b=rot(x1,y1);[x0,x1]=[Math.min(a[0],b[0]),Math.max(a[0],b[0])];[y0,y1]=[Math.min(a[1],b[1]),Math.max(a[1],b[1])];
  const q=[[x0,y1],[x1,y1],[x1+k,y1-k*.15],[x1+k,y0-k*.15],[x1,y0]].map(p=>Pv(p[0],p[1]).map(v=>v.toFixed(1)).join(',')).join(' ');
  G.push(`<polygon points="${q}" fill="rgba(30,45,30,.16)"/>`);}
function tree(x,y,s=1,kind){
  kind=kind||(rnd()<.25?'pine':'round');
  const [X,Y]=P(x,y);let o=`<ellipse cx="${(X+3*s).toFixed(1)}" cy="${(Y+1).toFixed(1)}" rx="${(6*s).toFixed(1)}" ry="${(3*s).toFixed(1)}" fill="rgba(30,50,30,.18)"/>`;
  o+=`<rect x="${(X-1*s).toFixed(1)}" y="${(Y-7*s).toFixed(1)}" width="${(2*s).toFixed(1)}" height="${(7*s).toFixed(1)}" fill="#7a5a3a"/>`;
  if(kind==='pine'){o+=`<path d="M${X} ${Y-26*s}L${X+7*s} ${Y-5*s}H${X-7*s}Z" fill="#2f8a4a"/><path d="M${X} ${Y-26*s}L${X+7*s} ${Y-5*s}H${X}Z" fill="#256f3b"/>`}
  else{const g=['#4caf50','#5cb85c','#43a047'][Math.floor(rnd()*3)];
    o+=`<circle cx="${X}" cy="${(Y-13*s).toFixed(1)}" r="${(7.5*s).toFixed(1)}" fill="${darken(g,.15)}"/><circle cx="${(X-1.6*s).toFixed(1)}" cy="${(Y-14.5*s).toFixed(1)}" r="${(5.6*s).toFixed(1)}" fill="${g}"/><circle cx="${(X-3*s).toFixed(1)}" cy="${(Y-16.5*s).toFixed(1)}" r="${(2.2*s).toFixed(1)}" fill="${lighten(g,.35)}"/>`}
  OBJ.push({k:kk(x,y),s:o});
}
const CARS=['#e53935','#1e88e5','#fdd835','#f5f5f5','#455a64','#8e24aa','#43a047','#fb8c00','#90a4ae'];
function car(x,y,dir,c){
  c=c||CARS[Math.floor(rnd()*CARS.length)];
  const L=9,W=4.6;let x0,y0,x1,y1;
  if(dir==='x'){x0=x-L/2;x1=x+L/2;y0=y-W/2;y1=y+W/2}else{x0=x-W/2;x1=x+W/2;y0=y-L/2;y1=y+L/2}
  let s=box(x0,y0,x1,y1,0,2.6,c,darken(c,.08),darken(c,.25));
  const ix=dir==='x'?[x0+2,y0+.6,x1-2.5,y1-.6]:[x0+.6,y0+2,x1-.6,y1-2.5];
  s+=box(ix[0],ix[1],ix[2],ix[3],2.6,2,lighten(c,.15),'#3b4a58','#2c3844');
  OBJ.push({k:kk(x,y),s});
}
function lot(x0,y0,x1,y1,dir,fill=.7){
  G.push(rect(x0,y0,x1,y1,'#8c9298'));
  const st=[];
  if(dir==='x'){ // cars parked along y (stalls stacked in rows along x)
    for(let x=x0+3;x<x1-6;x+=7){st.push(rect(x,y0+1,x+.5,y0+11,'#eef0f2'));if(y1-y0>24)st.push(rect(x,y1-11,x+.5,y1-1,'#eef0f2'));
      if(rnd()<fill)car(x+3.5,y0+6,'y');if(y1-y0>24&&rnd()<fill)car(x+3.5,y1-6,'y')}
  }else{
    for(let y=y0+3;y<y1-6;y+=7){st.push(rect(x0+1,y,x0+11,y+.5,'#eef0f2'));if(x1-x0>24)st.push(rect(x1-11,y,x1-1,y+.5,'#eef0f2'));
      if(rnd()<fill)car(x0+6,y+3.5,'x');if(x1-x0>24&&rnd()<fill)car(x1-6,y+3.5,'x')}
  }
  G.push(st.join(''));
}
function pSign(x,y){const [X,Y]=P(x,y);OBJ.push({k:kk(x,y),s:`<rect x="${X-.6}" y="${Y-16}" width="1.2" height="16" fill="#6b7680"/><rect x="${X-5}" y="${Y-25}" width="10" height="10" rx="2" fill="#1e63c6"/><text x="${X}" y="${Y-17.2}" text-anchor="middle" font-size="8" font-weight="700" fill="#fff" font-family="Prompt,sans-serif">P</text>`})}
function smallBox(x0,y0,x1,y1,h,c){OBJ.push({k:kk((x0+x1)/2,(y0+y1)/2),s:box(x0,y0,x1,y1,0,h,lighten(c,.2),c,darken(c,.2),'stroke')})}
function pavilion(x,y,c){const s=building(x-6,y-6,x+6,y+6,1,c);OBJ.push({k:kk(x,y),s:s.s})}
function generic(x0,y0,x1,y1,floors,c){shadow(x0,y0,x1,y1,floors*11);const b=building(x0,y0,x1,y1,floors,c);OBJ.push({k:kk((x0+x1)/2,(y0+y1)/2),s:b.s})}
function tag(x,y,z,text){LBL.push({x,y,z,text})}

const world=document.getElementById('world');
function build(){
G=[];OBJ=[];LBL=[];seed=7;
/* ---------- scene ---------- */
// ground: outer town grass, then campus plaza
slab(-90,40,1010,1075,'#b5dc95','#8d6b4a',16);
// town blocks outside
G.push(rect(-90,40,1010,132,'#cfe6b9'),rect(-90,968,1010,1075,'#cfe6b9'),rect(-90,132,42,968,'#cfe6b9'),rect(940,132,1010,968,'#cfe6b9'));
// main roads
road(-90,134,1010,162,true); road(-90,936,1010,964,true); road(48,134,78,1075,true); road(904,40,932,1075,true);
// road labels
function roadText(x,y,txt,axis){const [X,Y]=P(x,y);const o=P(0,0);
  let a=axis==='x'?[1,0]:[0,1];let ua=P(a[0],a[1]);ua=[ua[0]-o[0],ua[1]-o[1]];if(ua[0]<0){a=[-a[0],-a[1]];ua=[-ua[0],-ua[1]]}
  let b=[-a[1],a[0]];let ub=P(b[0],b[1]);ub=[ub[0]-o[0],ub[1]-o[1]];if(ua[0]*ub[1]-ua[1]*ub[0]<0)ub=[-ub[0],-ub[1]];
  const m=`matrix(${ua[0].toFixed(3)},${ua[1].toFixed(3)},${ub[0].toFixed(3)},${ub[1].toFixed(3)},${X.toFixed(1)},${Y.toFixed(1)})`;
  G.push(`<text transform="${m}" font-size="9" font-family="Prompt,sans-serif" font-weight="600" fill="#ffffff" fill-opacity=".9" text-anchor="middle" dominant-baseline="middle">${txt}</text>`)}
roadText(640,150,'ถนนเทิดพระเกียรติ','x'); roadText(640,950,'ถนนภูมิภักดี','x'); roadText(63,360,'ถนนเจริญชัย','y'); roadText(918,560,'ถนนสีหพนม','y');
// campus base
G.push(rect(CAMPUS[0],CAMPUS[1],CAMPUS[2],CAMPUS[3],'#ece2d4'));
G.push(poly([[CAMPUS[0],CAMPUS[3],0],[CAMPUS[2],CAMPUS[3],0],[CAMPUS[2],CAMPUS[3],3],[CAMPUS[0],CAMPUS[3],3]],'#d9cfc0'));
// lawns
[[86,168,200,256],[86,262,138,592],[86,598,112,930],[640,168,898,808],[124,822,290,930],[300,822,400,930],[596,822,898,930],[190,280,203,395],[190,405,203,520],[440,168,512,232]].forEach(r=>G.push(rect(...r,'#9fd27f')));
// sports field (bottom-right, per satellite)
G.push(rect(660,822,880,920,'#6fbf55'));const fl='#e9f5e1';
G.push(`<polygon points="${pts([[672,830],[868,830],[868,912],[672,912]])}" fill="none" stroke="${fl}" stroke-width="1.2"/>`,`<polyline points="${pts([[770,830],[770,912]])}" fill="none" stroke="${fl}" stroke-width="1.2"/>`);
{const [X,Y]=P(770,871);G.push(`<ellipse cx="${X}" cy="${Y}" rx="15" ry="8.7" fill="none" stroke="${fl}" stroke-width="1.2"/>`)}
// internal roads
[[180,262,628,272],[176,262,186,820],[598,262,608,820],[112,598,630,607],[112,810,612,820],[112,598,122,820],[291,598,300,820],[481,700,490,820],[300,445,625,453],[432,385,440,600],[325,381,440,389],[112,700,180,708],[78,268,180,276],[78,575,180,583],[291,820,300,936],[481,820,490,936],[440,165,448,262],[300,265,309,600]].forEach(r=>road(...r,false));
// pool
G.push(rect(518,372,588,412,'#d7e7ee'),rect(522,376,584,408,'#5cc6ee'),rect(526,380,566,392,'#8ad9f5'));
// parking lots
lot(214,176,326,246,'x',.85); lot(346,280,548,316,'x',.75); lot(142,290,176,560,'y',.5); lot(488,660,640,806,'x',.35); lot(126,712,168,800,'y',.7); lot(640,600,700,640,'x',.4);
lot(124,612,176,692,'y',.3);
// shadows + buildings
const tops={};
B.forEach(b=>{b.p.forEach(p=>shadow(p[0],p[1],p[2],p[3],(p[4]||b.f)*11+8))});
B.forEach(b=>{
  b.p.forEach((p,i)=>{
    const fl=p[4]||b.f;const r=building(p[0],p[1],p[2],p[3],fl,b.c);
    OBJ.push({k:kk((p[0]+p[2])/2,(p[1]+p[3])/2),s:`<g class="bld" data-b="${b.n}"><g class="body">${r.s}</g></g>`});
    if(i===0){tops[b.n]=r.top}
  });
  const p=b.p[0];b.cx=(p[0]+p[2])/2;b.cy=(p[1]+p[3])/2;b.top=tops[b.n];
});
// unlabeled buildings from the plan
generic(457,178,503,225,1,'#c94f5a');
// staff housing area (east side, per satellite) – unlabeled
for(let r=0;r<5;r++)for(let c=0;c<4;c++){const x=660+c*58,y=190+r*78; if(y>560&&c>2)continue; generic(x,y,x+34,y+26,1,['#8fa3b0','#a7b6a0','#b49a86'][ (r+c)%3])}
// small utility boxes
smallBox(310,423,326,439,8,'#9aa3aa'); smallBox(310,522,326,538,8,'#9aa3aa'); smallBox(572,896,588,912,8,'#9aa3aa');
// gazebos
pavilion(232,618,'#d64a2c'); pavilion(264,618,'#d64a2c');
// guard houses
smallBox(126,276,140,290,9,'#d8d2c4'); smallBox(126,560,140,574,9,'#d8d2c4');
// kiosk / shop
smallBox(112,310,130,326,9,'#f08a5d'); smallBox(258,720,276,736,9,'#f08a5d');
// ATM
smallBox(334,902,346,914,11,'#2d6fd1');
// gates (bottom)
[[270,322],[460,512]].forEach(([a,b])=>{OBJ.push({k:kk((a+b)/2,930),s:box(a,926,a+6,931,0,14,'#9c6b3f','#8a5a32','#6f4625')+box(b-6,926,b,931,0,14,'#9c6b3f','#8a5a32','#6f4625')+box(a+6,928,b-6,930,0,9,'#b07a48','#a06c3c','#84552d')})});
// shrine (golden) top-left + Buddha shrine bottom
function shrine(x,y){OBJ.push({k:kk(x,y),s:box(x-7,y-7,x+7,y+7,0,4,'#efe6d6','#d9cdb8','#c2b49c')+box(x-4,y-4,x+4,y+4,4,8,'#f1c232','#e0ad1f','#c28f12')+hipRoof(x-5,y-5,x+5,y+5,12,'#e0a91a').s})}
shrine(185,225); shrine(255,862);
// flag pole
{const [X,Y]=P(118,440);OBJ.push({k:kk(118,440),s:`<rect x="${X-.7}" y="${Y-46}" width="1.4" height="46" fill="#cfd6db"/><g transform="translate(${X+.7},${Y-46})"><rect width="16" height="10" fill="#a51931"/><rect y="1.7" width="16" height="6.6" fill="#f4f5f8"/><rect y="3.3" width="16" height="3.4" fill="#2d2a4a"/></g>`})}
// ambulance
car(160,360,'y','#ffffff');{const [X,Y]=P(160,360,5.2);OBJ.push({k:kk(161,361),s:`<rect x="${X-2}" y="${Y-1.2}" width="4" height="1.4" fill="#e53935"/>`})}
// traffic light bottom-left corner
{const [X,Y]=P(42,968);OBJ.push({k:kk(42,968),s:`<rect x="${X-.8}" y="${Y-30}" width="1.6" height="30" fill="#39424a"/><rect x="${X-3.5}" y="${Y-44}" width="7" height="16" rx="2" fill="#222b31"/><circle cx="${X}" cy="${Y-40}" r="1.9" fill="#ef5350"/><circle cx="${X}" cy="${Y-36}" r="1.9" fill="#ffca28"/><circle cx="${X}" cy="${Y-32}" r="1.9" fill="#66bb6a"/>`})}
// P signs
[[210,268],[330,262],[560,262],[150,412],[150,610],[205,700],[478,580],[548,580],[540,770],[110,850],[540,890],[245,525]].forEach(p=>pSign(...p));
// hedges next to ER / OPD
[[190,282,203,392],[190,407,203,518]].forEach(r=>{for(let y=r[1]+4;y<r[3]-2;y+=7)tree(196,y,.5,'round')});
// trees in lawns
function scatter(x0,y0,x1,y1,n){for(let i=0;i<n;i++)tree(x0+rnd()*(x1-x0),y0+rnd()*(y1-y0),.8+rnd()*.5)}
scatter(96,176,170,250,10); for(let y=300;y<590;y+=24)tree(100+rnd()*20,y,.95);
for(let y=620;y<925;y+=26)tree(96,y,.9);
scatter(135,885,280,925,5); scatter(310,885,395,925,4); scatter(600,826,650,925,4);
for(let x=652;x<900;x+=22)tree(x,812+rnd()*4,.9); for(let x=600;x<900;x+=26)tree(x,174,.9,'pine');
for(let y=240;y<800;y+=34)tree(890,y,.9,'pine');
[[600,470],[600,530],[600,590],[420,270],[300,250],[180,650],[300,665],[380,665],[560,710],[620,660],[620,720]].forEach(p=>tree(...p,.9));
// outside town context (unlabeled) + landmarks
generic(-70,420,20,560,2,'#9b8b7a'); tag(-25,490,40,'ศาลสว่างแดนดิน');
generic(260,982,420,1050,2,'#7c8fa0'); tag(340,1016,40,'ที่ว่าการอำเภอสว่างแดนดิน');
generic(-70,190,20,260,1,'#a7b6a0'); generic(-70,620,20,700,1,'#b49a86'); generic(-70,780,20,880,1,'#a7b6a0');
generic(80,982,200,1040,1,'#b49a86'); generic(470,982,600,1040,1,'#a7b6a0'); generic(650,982,820,1040,1,'#8fa3b0');
generic(150,55,300,118,1,'#b49a86'); generic(380,55,520,118,1,'#8fa3b0'); generic(620,55,860,118,1,'#a7b6a0'); generic(950,300,1000,420,1,'#b49a86'); generic(950,600,1000,760,1,'#8fa3b0');
for(let x=-60;x<1000;x+=46)tree(x,964+10+rnd()*6,.9); for(let y=170;y<930;y+=40)tree(32+rnd()*6,y,.8); for(let x=40;x<1000;x+=60)tree(x,124,.8);


// perimeter wall with gate openings
(function(){const gaps={W:[[262,282],[569,589]],S:[[284,330],[452,520]]};const [x0,y0,x1,y1]=CAMPUS;const T=2.5,H=7;
 function inGap(v,g){return (g||[]).some(([a,b])=>v>a&&v<b)}
 const seg=(ax,ay,bx,by)=>OBJ.push({k:kk((ax+bx)/2,(ay+by)/2)+.5,s:box(ax,ay,bx,by,0,H,'#f7f7f4','#e6e6e1','#c9c9c3','stroke')});
 for(let x=x0;x<x1;x+=16){const e=Math.min(x+16,x1);if(!inGap(x+8,gaps.S))seg(x,y1-T,e,y1);seg(x,y0,e,y0+T)}
 for(let y=y0;y<y1;y+=16){const e=Math.min(y+16,y1);if(!inGap(y+8,gaps.W))seg(x0,y,x0+T,e);seg(x1-T,y,x1,e)}
})();
/* ---------- render ---------- */
OBJ.sort((a,b)=>a.k-b.k);
let badges='';
B.forEach(b=>{const [X,Y]=P(b.cx,b.cy,b.top+4);b.X=X;b.Y=Y;
  badges+=`<g transform="translate(${X.toFixed(1)},${Y.toFixed(1)})"><path d="M0 7 -5 -1h10z" fill="#1d2b3a"/><circle cy="-11" r="13" fill="#1d2b3a" stroke="#fff" stroke-width="2.4"/>
  <text y="-6.2" text-anchor="middle" font-size="${b.n>9?13:14}" font-weight="700" fill="#fff" font-family="Prompt,sans-serif">${b.n}</text></g>`});
  {const [X,Y]=P(165,330,0);badges+=`<g transform="translate(${X.toFixed(1)},${Y.toFixed(1)})"><ellipse rx="16" ry="8" fill="#1565c0" fill-opacity=".25"/><ellipse rx="8" ry="4" fill="#1565c0" fill-opacity=".45"/>
  <path d="M0 0C-6-11-19-20-19-37A19 19 0 1 1 19-37C19-20 6-11 0 0Z" fill="#1565c0" stroke="#fff" stroke-width="2.6"/><circle cy="-37" r="7.5" fill="#fff"/>
  <g transform="translate(22,-62)"><rect x="0" y="0" width="128" height="30" rx="15" fill="#1565c0" stroke="#fff" stroke-width="2"/><text x="64" y="20.5" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="Prompt,sans-serif">คุณอยู่ที่นี่</text></g></g>`}
let tags='';
LBL.forEach(l=>{const [X,Y]=P(l.x,l.y,l.z);tags+=`<g transform="translate(${X.toFixed(1)},${Y.toFixed(1)})"><g class="sc2"><rect class="pill" x="-50" y="-11" height="20" rx="10" fill="#33413a" fill-opacity=".85"/><text class="nt" y="3.5" text-anchor="middle" font-size="10.5" fill="#fff" font-family="IBM Plex Sans Thai,Prompt,sans-serif">${l.text}</text></g></g>`});
world.innerHTML=`<g>${G.join('')}</g><g>${OBJ.map(o=>o.s).join('')}</g><g id="tags">${tags}</g><g id="badges">${badges}</g>`;

sizePills();
const [nx,ny]=[P(0,-1),P(0,0)];document.getElementById('needle').setAttribute('transform',`rotate(${(Math.atan2(nx[0]-ny[0],-(nx[1]-ny[1]))*180/Math.PI).toFixed(1)})`);
}
function sizePills(){document.querySelectorAll('#map .pill').forEach(r=>{const t=r.parentNode.querySelector('.nt');const w=t.getComputedTextLength()+16;r.setAttribute('x',-w/2);r.setAttribute('width',w)})}



ROT=+(new URLSearchParams(location.search).get('rot')||2);
build();
const fit=()=>{const R=[[-40,110],[960,110],[960,1000],[-40,1000]];const pp=R.flatMap(([x,y])=>[P(x,y,0),P(x,y,70)]);const xs=pp.map(p=>p[0]),ys=pp.map(p=>p[1]);const bb={x:Math.min(...xs),y:Math.min(...ys),width:Math.max(...xs)-Math.min(...xs),height:Math.max(...ys)-Math.min(...ys)};const pad=0;document.getElementById('map').setAttribute('viewBox',`${bb.x-pad} ${bb.y-pad} ${bb.width+2*pad} ${bb.height+2*pad}`);sizePills();};
fit();
document.getElementById('legend').innerHTML=B.map(b=>`<li><span class="pin" style="background:${darken(b.c,.12)}"><b>${b.n}</b></span><span>${b.name}</span></li>`).join('');
document.fonts.ready.then(()=>{sizePills();document.body.dataset.ready=1});
})();
