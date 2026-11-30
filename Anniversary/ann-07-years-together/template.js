
const __vsmH=window.__vsmW||(window.__vsmW=function(k,d,tid){
if(typeof VSM_LOAD_SAMPLES!=='undefined'||typeof d!=='function')return d;
var st=window.__vsmS;
if(!st){
st=window.__vsmS={ok:false,n:0,im:[],pend:[],phs:[],ph:new WeakMap(),fp:null};
st.isPh=function(p){
if(!p||!p.getContext||p.width!==600||p.height!==800)return false;
if(st.ph.has(p))return st.ph.get(p);
var f=function(c){var x=c.getContext('2d'),a=[];for(var q=0;q<40;q++){a.push(x.getImageData(10+(q%8)*73,10+Math.floor(q/8)*150,1,1).data.join(','))}return a.join('|')};
if(!st.fp&&typeof VSM_PLACEHOLDER==='function'){st.fp=[0,1,2,3,4].map(function(i){return f(VSM_PLACEHOLDER(i))})}
var r=!!st.fp&&st.fp.indexOf(f(p))>=0;st.ph.set(p,r);if(r)st.phs.push(p);return r;
};
st.pick=function(k,i,tid){
var CR={Love:[0,12],Anniversary:[0,12],Sad:[12,9],Attitude:[21,14],Lyrical:[21,14],Quotes:[21,14],Friendship:[35,4],Birthday:[35,4],Festival:[39,13],Devotional:[52,38],'Good Morning':[52,38]};
var r=CR[k.split('/')[0]]||[0,90];
var ts=String(tid==null?'':tid);var nm=/\d+/.exec(ts);var ord=0;
if(nm){ord=parseInt(nm[0],10)}else{for(var j=0;j<ts.length;j++)ord=(ord*31+ts.charCodeAt(j))%100003}
var n=r[1];var base=r[0]+((ord+i)%n);
for(var q=0;q<n;q++){var c=st.im[r[0]+((base-r[0]+q)%n)];if(c)return c}
return null;
};
st.map=function(k,S,tid){var N=Object.assign({},S);N.photos=S.photos.map(function(p,i){return st.isPh(p)?(st.pick(k,i,tid)||p):p});return N};
var cov=function(c,im){var x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);var s=Math.max(c.width/im.width,c.height/im.height);x.drawImage(im,(c.width-im.width*s)/2,(c.height-im.height*s)/2,im.width*s,im.height*s)};
var fin=function(){
st.n++;if(st.n<90)return;
var ok=st.im.filter(Boolean);if(!ok.length)return;
try{
st.pend.forEach(function(e){e.S.photos.forEach(function(p){st.isPh(p)})});
st.phs.forEach(function(c,i){cov(c,ok[i%ok.length])});
st.pend.forEach(function(e){try{var c=e.c;c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.setTransform(e.m);e.d(c,e.t,st.map(e.k,e.S,e.id));c.restore()}catch(x){console.log('vsmR',String(x&&x.message))}});
st.pend.forEach(function(e){try{var cv=e.id&&document.querySelector('.card[data-id="'+e.id+'"] canvas');if(cv)cv.getContext('2d').drawImage(e.c.canvas,0,0,cv.width,cv.height)}catch(x){console.log('vsmC',String(x&&x.message))}});
st.pend=[];st.ok=true;
}catch(e){console.log('vsmF',String(e&&e.message))}
};
for(var i=0;i<90;i++)(function(i){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);st.im[i]=c;fin()};im.onerror=fin;im.src='/remote/samples/s'+(i<9?'0':'')+(i+1)+'.jpg'})(i);
}
return function(c,t,S){
st.calls=(st.calls||0)+1;if(S&&S.photos&&st.ok)st.okc=(st.okc||0)+1;
if(!S||!S.photos)return d(c,t,S);
if(!st.ok){if(c.canvas&&c.canvas.width===270)st.pend.push({c:c,m:c.getTransform(),t:t,d:d,k:k,S:S,id:tid});return d(c,t,S)}
return d(c,t,st.map(k,S,tid));
};
});
return __vsmH("Anniversary/ann-07-years-together/template.js",(function(){
return function(ctx,t,S){
const PH=S.photos,NP=PH.length,TX=S.text||{};
const im=i=>PH[i%NP];
const pr=(t,t0,d)=>clamp((t-t0)/(d||1));
const ez=(t,t0,d)=>easeOutBack(pr(t,t0,d));
const eo=(t,t0,d)=>easeOut(pr(t,t0,d));
function bg(ctx,cols){const g=ctx.createLinearGradient(0,0,0,H);cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function qCard(ctx,p,x,y,w,h,zoom,r){ctx.save();rr(ctx,x,y,w,h,r||0);ctx.clip();cover(ctx,p,x,y,w,h,zoom||1,0,0);ctx.restore()}
function qPhotoCard(ctx,p,cx,cy,w,h,rot,sc,al,pad,r){if(sc<=0||al<=0)return;const q=pad===undefined?10:pad,rad=r===undefined?14:r;ctx.save();ctx.globalAlpha*=al;ctx.translate(cx,cy);ctx.rotate(rot);ctx.scale(sc,sc);ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=20;ctx.shadowOffsetY=8;ctx.fillStyle='#fff';rr(ctx,-w/2,-h/2,w,h,rad);ctx.fill();ctx.shadowColor='transparent';qCard(ctx,p,-w/2+q,-h/2+q,w-2*q,h-2*q,1,Math.max(0,rad-q*.6));ctx.restore()}
function qPol(ctx,p,cx,cy,w,h,rot,sc,al,cap,font){if(sc<=0||al<=0)return;ctx.save();ctx.globalAlpha*=al;ctx.translate(cx,cy);ctx.rotate(rot);ctx.scale(sc,sc);ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=18;ctx.shadowOffsetY=8;ctx.fillStyle='#fdfdfb';ctx.fillRect(-w/2,-h/2,w,h);ctx.shadowColor='transparent';const q=w*.06;qCard(ctx,p,-w/2+q,-h/2+q,w-2*q,h-2*q-h*.14,1,0);if(cap){ctx.fillStyle='#3a2a2a';ctx.font=font||'italic 26px '+SERIF;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(cap,0,h/2-h*.07)}ctx.restore()}
function qHex(ctx,cx,cy,r){ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;ctx[i?'lineTo':'moveTo'](cx+r*Math.cos(a),cy+r*Math.sin(a))}ctx.closePath()}
function qFall(ctx,t,sd,n,cols,sp,sz,shape){const r=rng(sd);for(let i=0;i<n;i++){const x0=r()*W,ph=r()*TAU,v=sp*(.5+r()),y=((r()*H+t*v*60)%(H+40))-20,x=x0+Math.sin(t*1.3+ph)*18,s=sz*(.6+r()*.8),c=cols[i%cols.length];ctx.save();ctx.globalAlpha=.85;ctx.fillStyle=c;ctx.translate(x,y);ctx.rotate(t*(1+r()*3)+ph);if(shape==='round'){ctx.beginPath();ctx.ellipse(0,0,s*.6,s,0,0,TAU);ctx.fill()}else ctx.fillRect(-s/2,-s/4,s,s/2);ctx.restore()}}
function qHearts(ctx,t,sd,n,cols,sp){const r=rng(sd);for(let i=0;i<n;i++){const x=r()*W,v=sp*(.5+r()),y=H+30-((r()*H+t*v*50)%(H+60)),s=.5+r()*.9,c=cols[i%cols.length];ctx.save();ctx.fillStyle=c;heartPath(ctx,x,y,s);ctx.fill();ctx.restore()}}
function qSpk(ctx,t,sd,n,x0,y0,w,h,col){const r=rng(sd);ctx.save();ctx.fillStyle=col;for(let i=0;i<n;i++){const x=x0+r()*w,y=y0+r()*h,ph=r()*TAU,sz=4+r()*8,a=Math.pow(Math.max(0,Math.sin(t*2+ph)),3);if(a>0.02)star(ctx,x,y,sz,a)}ctx.restore()}
function qBok(ctx,t,sd,n,cols){const r=rng(sd);for(let i=0;i<n;i++){const x=r()*W+Math.sin(t*.3+i)*20,y=(((r()*H-t*(10+r()*14))%H)+H)%H,s=20+r()*60;const g=ctx.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,cols[i%cols.length]);g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,s,0,TAU);ctx.fill()}}
function qTxt(ctx,s,x,y,font,col,al){if(!s||al<=0)return;ctx.save();ctx.globalAlpha*=al;ctx.font=font;ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.restore()}
function qLines(ctx,lines,font,cx,y0,lh,col,al,glow){ctx.save();ctx.globalAlpha*=al;ctx.font=font;ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';if(glow){ctx.shadowColor=glow;ctx.shadowBlur=26}lines.forEach((ln,i)=>ctx.fillText(ln,cx,y0+i*lh));ctx.restore()}
function qFit(ctx,s,font,maxW,maxL,st){const f=fit(ctx,s||' ',font,maxW,maxL,st,16);return {lines:f.lines,size:f.size,font:font.replace('$',f.size)}}
function qCap(ctx,s,font,maxW,maxL,st,cx,y,col,al,glow){const f=qFit(ctx,s,font,maxW,maxL,st);const lh=f.size*1.12;qLines(ctx,f.lines,f.font,cx,y,lh,col,al,glow);return f}
function qTyped(ctx,s,x,y,lh,font,col,n,maxW){ctx.save();ctx.font=font;ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='alphabetic';const L=wrap(ctx,s||'',maxW);let left=Math.floor(n);L.forEach((ln,i)=>{const k=Math.max(0,Math.min(ln.length,left));left-=ln.length+1;if(k>0)ctx.fillText(ln.slice(0,k),x,y+i*lh)});ctx.restore()}
function qReveal(ctx,lines,font,cx,y0,lh,col,t,t0,step){ctx.save();ctx.font=font;ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='middle';let wi=0;lines.forEach((ln,li)=>{const ws=ln.split(' ');const full=ctx.measureText(ln).width;let x=cx-full/2;const y=y0+li*lh;ws.forEach(w=>{const sp=ctx.measureText(w+' ').width;const p=pr(t,t0+wi*step,0.5);if(p>0){ctx.save();ctx.globalAlpha*=p;ctx.fillText(w,x,y+(1-easeOut(p))*16);ctx.restore()}x+=sp;wi++})});ctx.restore()}
function qLetters(ctx,s,cx,y,maxW,font,col,st,t,t0,step){ctx.save();ctx.font=font;let w=ctx.measureText(s).width;let f=font;if(w>maxW){const sz=parseFloat(font.match(/(\d+)px/)[1])*maxW/w;f=font.replace(/(\d+)px/,Math.floor(sz)+'px');ctx.font=f;w=ctx.measureText(s).width}
 let x=cx-w/2;ctx.textAlign='left';ctx.textBaseline='middle';[...s].forEach((c,i)=>{ctx.font=f;const cw=ctx.measureText(c).width;const p=pr(t,t0+i*step,0.7);if(p>0&&c!==' '){const sc=easeOutBack(p);ctx.save();ctx.translate(x+cw/2,y+(1-easeOut(p))*-40);ctx.scale(sc,sc);ctx.globalAlpha*=clamp(p*2);ctx.lineWidth=6;ctx.strokeStyle=st;ctx.strokeText(c,-cw/2,0);ctx.fillStyle=col;ctx.fillText(c,-cw/2,0);ctx.restore()}x+=cw});ctx.restore()}
function qGlowRect(ctx,x,y,w,h,r,col,blur,lw){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.shadowColor=col;ctx.shadowBlur=blur;rr(ctx,x,y,w,h,r);ctx.stroke();ctx.restore()}

function qFull(ctx,p,t,zs,dz,px,py){const k=pr(t,0,30);cover(ctx,p,0,0,W,H,zs+dz*k,px*(2*k-1),py*(2*k-1))}
function qGrade(ctx,col,mode,al){ctx.save();ctx.globalCompositeOperation=mode||'soft-light';ctx.globalAlpha=al;ctx.fillStyle=col;ctx.fillRect(0,0,W,H);ctx.restore()}
function qFade(ctx,a,from,col){const g=ctx.createLinearGradient(0,H*from,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,col||'rgba(12,0,20,'+a+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function qTopFade(ctx,a,to){const g=ctx.createLinearGradient(0,0,0,H*to);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H*to)}
function qNeon(ctx,t,inset,col,lw){ctx.save();ctx.globalAlpha=0.65+0.35*Math.pow(Math.sin(t*2.2),2);ctx.strokeStyle=col;ctx.lineWidth=lw||3;ctx.shadowColor=col;ctx.shadowBlur=18;rr(ctx,inset,inset,W-2*inset,H-2*inset,30);ctx.stroke();ctx.restore()}
function qLeak(ctx,t,col,sd){const r=rng(sd);const a=r(),b=r();const cx=W*(0.25+0.5*(0.5+0.5*Math.sin(t*0.2+a*6))),cy=H*(0.05+0.3*b);const g=ctx.createRadialGradient(cx,cy,0,cx,cy,W*0.75);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
function qSweep(ctx,t,t0,col,dur){let p=((t-t0)%dur+dur)%dur/dur;if(p>0.6)return;p/=0.6;const x=-W*0.5+p*W*1.6;ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createLinearGradient(x-90,0,x+90,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-90,0);ctx.lineTo(x+90,0);ctx.lineTo(x+90+H*.35,H);ctx.lineTo(x-90+H*.35,H);ctx.closePath();ctx.fill();ctx.restore()}
function qStrip(ctx,t,side,al){ctx.save();ctx.globalAlpha=al;ctx.fillStyle='rgba(0,0,0,.5)';const x=side==='L'?0:W-40;ctx.fillRect(x,0,40,H);ctx.fillStyle='rgba(255,255,255,.8)';const off=(t*36)%36;for(let y=-36+off;y<H+36;y+=36){ctx.fillRect(side==='L'?10:W-24,y,14,18)}ctx.restore()}
function qRain(ctx,t,sd,n,col){const r=rng(sd);ctx.save();ctx.strokeStyle=col;ctx.lineWidth=1.3;for(let i=0;i<n;i++){const x=r()*W,sp=240+r()*200,ph=r()*H,al=.2+r()*.35;const y=((ph+t*sp)%(H+80))-40;ctx.globalAlpha=al;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-6,y+22);ctx.stroke()}ctx.restore()}
function qDust(ctx,t,sd,n,col){const r=rng(sd);ctx.save();ctx.fillStyle=col;for(let i=0;i<n;i++){const x0=r()*W,y0=r()*H,ph=r()*TAU,s=1+r()*2.4,v=6+r()*10;const x=x0+Math.sin(t*.4+ph)*14,y=((y0-t*v)%H+H)%H;ctx.globalAlpha=.25+.5*Math.abs(Math.sin(t*.9+ph));ctx.beginPath();ctx.arc(x,y,s,0,TAU);ctx.fill()}ctx.restore()}
function qRing(ctx,cx,cy,r,col,lw){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw||3;ctx.shadowColor=col;ctx.shadowBlur=14;ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.stroke();ctx.restore()}
function qHeartLine(ctx,t,cx,cy,s,col,lw){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw||3;ctx.shadowColor=col;ctx.shadowBlur=20;ctx.globalAlpha=.7+.3*Math.sin(t*3);heartPath(ctx,cx,cy,s);ctx.stroke();ctx.restore()}
function qBalloon(ctx,t,x0,sd,col,s){const y=H+80-((t*38+sd*97)%(H+200));ctx.save();ctx.translate(x0+Math.sin(t*.8+sd)*10,y);ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,0,s*.8,s,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(-s*.3,-s*.45,s*.16,s*.28,-.4,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,s);ctx.quadraticCurveTo(-s*.3,s+30,s*.1,s+60);ctx.stroke();ctx.restore()}
function qFlame(ctx,x,y,s,t,ph){const f=.8+.2*Math.sin(t*9+ph);ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,0,x,y,s*5*f);g.addColorStop(0,'rgba(255,205,110,.95)');g.addColorStop(.35,'rgba(255,130,40,.4)');g.addColorStop(1,'rgba(255,80,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,s*5*f,0,TAU);ctx.fill();ctx.restore()}
function qCaret(ctx,s,x,y,font,col,t,t0,cps){const full=s||'';const n=Math.max(0,Math.min(full.length,Math.floor((t-t0)*cps)));const typed=full.slice(0,n);ctx.save();ctx.font=font;ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(typed,x,y);if(n<full.length||Math.floor(t*2)%2===0){const w=ctx.measureText(typed).width;ctx.fillRect(x+w+3,y-16,3,32)}ctx.restore()}

const DEVF='Lohit Devanagari, Mangal, Noto Sans Devanagari, '+SANS;
function qGold(ctx,x0,y0,x1,y1){const g=ctx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#fff4b8');g.addColorStop(.45,'#f5c04a');g.addColorStop(1,'#9a6212');return g}
function qDevCap(ctx,s,maxW,y,col,al,glow){return qCap(ctx,s,'bold $px '+DEVF,maxW,2,84,W/2,y,col,al,glow||'rgba(255,190,60,.9)')}
function qDim(ctx,a){ctx.save();ctx.fillStyle='rgba(0,0,0,'+a+')';ctx.fillRect(0,0,W,H);ctx.restore()}
function qFrame(ctx,col,inset,al){ctx.save();ctx.globalAlpha*=al;ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.lineWidth=2.5;rr(ctx,inset,inset,W-2*inset,H-2*inset,18);ctx.stroke();ctx.lineWidth=1;rr(ctx,inset+8,inset+8,W-2*inset-16,H-2*inset-16,12);ctx.stroke();ctx.restore()}
function qMarigold(ctx,x,y,r,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);for(let i=0;i<12;i++){ctx.save();ctx.rotate(i*TAU/12);ctx.fillStyle=i%2?'#ff9a1a':'#ffc21a';ctx.beginPath();ctx.ellipse(0,-r*.55,r*.3,r*.55,0,0,TAU);ctx.fill();ctx.restore()}ctx.fillStyle='#d9580a';ctx.beginPath();ctx.arc(0,0,r*.28,0,TAU);ctx.fill();ctx.restore()}
function qGarland(ctx,x0,y0,x1,y1,sag,n,r,t){const P=u=>[x0+(x1-x0)*u,y0+(y1-y0)*u+sag*4*u*(1-u)];ctx.save();ctx.strokeStyle='rgba(70,130,40,.9)';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=40;i++){const p=P(i/40);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.stroke();ctx.restore();for(let i=0;i<n;i++){const p=P((i+.5)/n);qMarigold(ctx,p[0],p[1],r*(i%3===1?.8:1),t*.3+i)}}
function qDiya(ctx,x,y,s,t,ph){ctx.save();ctx.fillStyle=qGold(ctx,x-s,y,x+s,y+s*.6);ctx.beginPath();ctx.moveTo(x-s,y);ctx.quadraticCurveTo(x,y+s*.9,x+s,y);ctx.quadraticCurveTo(x,y+s*.3,x-s,y);ctx.fill();ctx.restore();const f=.85+.15*Math.sin(t*9+(ph||0));ctx.save();ctx.fillStyle='#ffd27a';ctx.shadowColor='#ffb020';ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(x-s*.22,y);ctx.quadraticCurveTo(x-s*.22,y-s*.7*f,x,y-s*.95*f);ctx.quadraticCurveTo(x+s*.22,y-s*.7*f,x+s*.22,y);ctx.fill();ctx.restore();qFlame(ctx,x,y-s*.5,s*.4,t,ph||0)}
function qLotus(ctx,x,y,s,col){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;for(let i=-2;i<=2;i++){ctx.save();ctx.rotate(i*.42);ctx.beginPath();ctx.ellipse(0,-s*.5,s*.18,s*.5,0,0,TAU);ctx.fill();ctx.restore()}ctx.restore()}
function qRangoli(ctx,cx,cy,r,t,cols){ctx.save();ctx.translate(cx,cy);ctx.rotate(t*.08);for(let k=1;k<=4;k++){const R2=r*k/4,n=8+k*4;for(let i=0;i<n;i++){const a=i*TAU/n;ctx.fillStyle=cols[(i+k)%cols.length];ctx.beginPath();ctx.arc(Math.cos(a)*R2,Math.sin(a)*R2,r*.05,0,TAU);ctx.fill()}}ctx.restore()}
function qMandala(ctx,cx,cy,r,t,col){ctx.save();ctx.translate(cx,cy);ctx.rotate(t*.15);ctx.strokeStyle=col;ctx.lineWidth=1.6;ctx.shadowColor=col;ctx.shadowBlur=10;for(let i=0;i<12;i++){ctx.save();ctx.rotate(i*TAU/12);ctx.beginPath();ctx.ellipse(0,-r*.5,r*.16,r*.5,0,0,TAU);ctx.stroke();ctx.restore()}ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke();ctx.restore()}
function qBolt(ctx,t,sd,col){const r=rng(sd);const P=[];const ins=12;const C=[[ins,ins],[W-ins,ins],[W-ins,H-ins],[ins,H-ins]];for(let s=0;s<4;s++){const a=C[s],b=C[(s+1)%4];for(let i=0;i<24;i++){const u=i/24,j=(r()-.5)*26;let x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;if(a[1]===b[1])y+=j;else x+=j;P.push([x,y])}}ctx.save();ctx.globalAlpha=(Math.sin(t*23)>-.2?1:.25)*(.8+.2*Math.sin(t*5));ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineJoin='round';ctx.shadowColor=col;ctx.shadowBlur=24;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke();ctx.restore()}
function qGlitch(ctx,p,t,sd,n,amt){const r=rng(Math.floor(t*6)*7+sd);for(let i=0;i<n;i++){const y=r()*H,h=8+r()*60,dx=(r()-.5)*amt;ctx.save();ctx.beginPath();ctx.rect(0,y,W,h);ctx.clip();cover(ctx,p,dx,0,W,H,1.02,0,0);ctx.restore()}}
function qStreaks(ctx,t,sd,n,cols){const r=rng(sd);ctx.save();ctx.globalCompositeOperation='screen';ctx.lineCap='round';for(let i=0;i<n;i++){const x=r()*W,y=r()*H,L=120+r()*200,a=-.6+r()*.3,c=cols[i%cols.length];ctx.strokeStyle=c;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.lineWidth=2+r()*3;ctx.setLineDash([L*.4,L*2]);ctx.lineDashOffset=-t*(120+r()*160)-i*37;ctx.globalAlpha=.6+.4*r();ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);ctx.stroke()}ctx.restore()}
function qGlowDots(ctx,t,sd,n,cols){const r=rng(sd);ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<n;i++){const x0=r()*W,y0=r()*H,s=1+r()*3,v=8+r()*20,ph=r()*TAU;const x=x0+Math.sin(t*.7+ph)*12,y=((y0-t*v)%H+H)%H;const c=cols[i%cols.length];ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=10;ctx.globalAlpha=.4+.6*Math.abs(Math.sin(t*1.3+ph));ctx.beginPath();ctx.arc(x,y,s,0,TAU);ctx.fill()}ctx.restore()}
function qBurst(ctx,t,t0,x,y,col,R){const p=(((t-t0)%3)+3)%3/1.6;if(p>1)return;ctx.save();ctx.globalCompositeOperation='screen';ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=12;ctx.lineWidth=2.2;ctx.globalAlpha=1-p;for(let i=0;i<16;i++){const a=i*TAU/16,r1=R*easeOut(p)*.6,r2=R*easeOut(p);ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);ctx.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2);ctx.stroke()}ctx.restore()}
function qRose(ctx,x,y,s,col){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;for(let i=0;i<5;i++){ctx.save();ctx.rotate(i*TAU/5);ctx.beginPath();ctx.ellipse(0,-s*.35,s*.35,s*.42,0,0,TAU);ctx.fill();ctx.restore()}ctx.fillStyle='rgba(120,0,30,.7)';ctx.beginPath();ctx.arc(0,0,s*.22,0,TAU);ctx.fill();ctx.restore()}
function qSilhouette(ctx,x,y,s,col){ctx.save();ctx.fillStyle=col;for(const d of [-1,1]){const cx=x+d*s*.45;ctx.beginPath();ctx.arc(cx,y-s*.75,s*.18,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(cx-s*.2,y-s*.55);ctx.quadraticCurveTo(cx-s*.26,y,cx-s*.22,y+s*.8);ctx.lineTo(cx+s*.22,y+s*.8);ctx.quadraticCurveTo(cx+s*.26,y,cx+s*.2,y-s*.55);ctx.closePath();ctx.fill()}ctx.restore()}
function qSun(ctx,x,y,r){ctx.save();const g=ctx.createRadialGradient(x,y,r*.2,x,y,r*2.6);g.addColorStop(0,'rgba(255,200,90,1)');g.addColorStop(.35,'rgba(255,110,60,.55)');g.addColorStop(1,'rgba(255,60,90,0)');ctx.globalCompositeOperation='screen';ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*2.6,0,TAU);ctx.fill();ctx.restore()}
function qChariot(ctx,x,y,s,col){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.strokeStyle=col;ctx.fillRect(-s,-s*.2,s*2,s*.35);ctx.beginPath();ctx.moveTo(-s*.8,-s*.2);ctx.lineTo(-s*.55,-s*.9);ctx.lineTo(s*.55,-s*.9);ctx.lineTo(s*.8,-s*.2);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-s*.2,-s*.9);ctx.lineTo(0,-s*1.25);ctx.lineTo(s*.2,-s*.9);ctx.closePath();ctx.fill();ctx.lineWidth=s*.09;for(const d of [-.8,.8]){ctx.beginPath();ctx.arc(s*d,s*.3,s*.26,0,TAU);ctx.stroke()}ctx.restore()}
function qRakhi(ctx,x,y,s){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ffd34d';ctx.lineWidth=s*.12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*1.6,0);ctx.bezierCurveTo(-s*.6,-s*.4,s*.6,s*.4,s*1.6,0);ctx.stroke();ctx.fillStyle='#ff4f7b';for(let i=-3;i<=3;i++){ctx.beginPath();ctx.arc(i*s*.22,Math.sin(i)*s*.1,s*.1,0,TAU);ctx.fill()}ctx.restore()}

const SD=407;const cap=TX.caption||'Happy Anniversary',nm=TX.name||'Hum Tum',yrs=TX.years||'5';
ctx.save();ctx.beginPath();ctx.rect(0,0,W/2,H);ctx.clip();qFull(ctx,im(0),t,1.03,.04,.2,0);ctx.restore();ctx.save();ctx.beginPath();ctx.rect(W/2,0,W/2,H);ctx.clip();qFull(ctx,im(1),t,1.03,.04,-.2,0);ctx.restore();ctx.save();ctx.strokeStyle='rgba(255,220,235,.9)';ctx.shadowColor='#ff5fa2';ctx.shadowBlur=18;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(W/2,0);ctx.lineTo(W/2,H);ctx.stroke();ctx.restore();
qGrade(ctx,'#ff7fae','overlay',.15);
qBok(ctx,t,SD,8,['rgba(255,220,235,.3)']);
qFade(ctx,.8,.45);
qCap(ctx,yrs+' Saal ka Pyaar',"bold $px "+SERIF,470,1,96,W/2,700,'#ffd6e8',eo(t,.2,1),'rgba(255,70,140,.95)');
qCap(ctx,cap,'italic $px '+SERIF,470,2,60,W/2,790,'#fff0f6',eo(t,.5,1),null);
qTxt(ctx,nm,W/2,880,'26px '+SERIF,'#ffe3ef',eo(t,1,.8));
};
})(),"ann-07-years-together");
