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

const SD=106;const cap=TX.caption||'Happy Birthday',nm=TX.name||'';
const g=ctx.createRadialGradient(W/2,H/2,20,W/2,H/2,700);g.addColorStop(0,'#2a1642');g.addColorStop(1,'#05010c');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
const FC=['#ffd66b','#ff5c8a','#6bd8ff'],FX=[120,430,270],FY=[220,250,150];
for(let b=0;b<3;b++){const cyc=2.6,tt=(t+b*0.9)%cyc;if(tt<1.6){const R2=eo(0,0,1)+easeOut(tt/1.6)*140;ctx.save();ctx.fillStyle=FC[b];ctx.globalAlpha=1-tt/1.6;for(let j=0;j<20;j++){const a=j/20*TAU;ctx.beginPath();ctx.arc(FX[b]+Math.cos(a)*R2,FY[b]+Math.sin(a)*R2,3.2,0,TAU);ctx.fill()}ctx.restore()}}
const k=ez(t,0.1,0.9);
ctx.save();ctx.translate(270,430);ctx.scale(Math.max(0,k),Math.max(0,k));ctx.shadowColor='rgba(255,210,107,.7)';ctx.shadowBlur=30;ctx.strokeStyle='#ffd66b';ctx.lineWidth=10;ctx.beginPath();ctx.arc(0,0,174,0,TAU);ctx.stroke();ctx.shadowBlur=0;ctx.beginPath();ctx.arc(0,0,166,0,TAU);ctx.clip();cover(ctx,im(0),-166,-166,332,332,1,0,0);ctx.restore();
qCap(ctx,cap,'italic bold $px '+SERIF,460,2,56,270,700,'#ffd66b',eo(t,0.8,0.8),'rgba(255,200,80,.5)');
qTxt(ctx,nm,270,830,'bold 32px '+SANS,'#fff',eo(t,1.4,0.8));

};
