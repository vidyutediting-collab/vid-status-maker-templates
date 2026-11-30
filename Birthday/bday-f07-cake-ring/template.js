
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
return __vsmH("Birthday/bday-f07-cake-ring/template.js",(function(){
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

const SD=407;const cap=TX.caption||'Cake Time',nm=TX.name||'Meri Jaan';
qFull(ctx,im(0),t,1.04,.05,0,.3);
qGrade(ctx,'#ffb8d0','soft-light',.25);
qFall(ctx,t,SD,18,['rgba(255,220,90,.9)','rgba(255,120,180,.9)','rgba(120,230,255,.9)'],.3,6,'round');
qFade(ctx,.78,.55,'rgba(24,6,18,.85)');
const a=t*1.2;for(let i=0;i<10;i++){const an=a+i*TAU/10;ctx.save();ctx.globalAlpha=.9;ctx.fillStyle=i%2?'#ffd95c':'#ff6fb1';ctx.beginPath();ctx.arc(W/2+Math.cos(an)*150,790+Math.sin(an)*60,5,0,TAU);ctx.fill();ctx.restore()}
qCap(ctx,cap,'bold $px '+SANS,430,1,80,W/2,780,'#ffffff',eo(t,.3,1),'rgba(255,120,180,.95)');
qTxt(ctx,nm,W/2,880,'600 28px '+SANS,'#ffe3f0',eo(t,1,.8));
};
})(),"bday-f07-cake-ring");
