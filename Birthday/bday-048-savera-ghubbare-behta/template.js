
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
return __vsmH("Birthday/bday-048-savera-ghubbare-behta/template.js",(function(){

const mk=(s,n,f)=>{const r=rng(s);return Array.from({length:n},(_,i)=>f(r,i))};
const rot0=(a,w,h)=>Math.cos(a)+Math.max(w/h,h/w)*Math.abs(Math.sin(a));
const one=(ctx,img,R,m,al)=>{const x=R[0],y=R[1],w=R[2],h=R[3];ctx.save();ctx.globalAlpha*=al;if(m[3]){ctx.translate(x+w/2,y+h/2);ctx.rotate(m[3]);cover(ctx,img,-w/2,-h/2,w,h,m[0]*rot0(m[3],w,h),m[1],m[2])}else cover(ctx,img,x,y,w,h,m[0],m[1],m[2]);ctx.restore()};
const PL=(ctx,t,ph,R,M)=>{const x=R[0],y=R[1],w=R[2],h=R[3],n=ph.length,P=M.p||6,f=MO[M.k]||MO.zin,TF=.9;
 ctx.save();if(R[4])rr(ctx,x,y,w,h,R[4]);else{ctx.beginPath();ctx.rect(x,y,w,h)}ctx.clip();ctx.fillStyle='#000';ctx.fillRect(x,y,w,h);
 let k=0,lt=t;if(n>1){k=Math.floor(t/P);lt=t-k*P}
 const i=k%n,cur=ph[i],u=n>1?clamp(lt/P):.5-.5*Math.cos(t*Math.PI/P);let m=f(u,t);
 const e0=k===0?easeOut(t/1.3):1;let ox=0,oy=0;
 if(e0<1&&M.in==='iris'){ctx.beginPath();ctx.arc(x+w/2,y+h/2,Math.hypot(w,h)/2*e0,0,TAU);ctx.clip()}else if(e0<1&&M.in==='wipe'){ctx.beginPath();ctx.rect(x,y,w*e0,h);ctx.clip()}
 if(e0<1){const q=M.in;if(q==='spin'){m=[m[0]+(1-e0)*.2,m[1],m[2],m[3]+(1-e0)*.15]}else if(q==='zoom')m=[m[0]+(1-e0)*.35,m[1],m[2],m[3]];else if(q==='slide')ox=(1-e0)*w*.4;else if(q==='drop')oy=-(1-e0)*h*.22;
  if(q==='spin'||q==='slide'||q==='drop')one(ctx,cur,R,[1.7,0,0,0],1)}
 if(n>1&&k>0&&lt<TF){const e=easeOut(lt/TF),pv=ph[(i-1+n)%n],tr=M.tr||'fade',pm=f(1,t);
  if(tr==='push'){ctx.save();ctx.translate(-e*w*.35,0);one(ctx,pv,R,pm,1);ctx.restore();ctx.save();ctx.translate((1-e)*w,0);one(ctx,cur,R,m,1);ctx.restore()}
  else if(tr==='drop'){one(ctx,pv,R,pm,1);ctx.save();ctx.translate(0,-(1-e)*h);one(ctx,cur,R,m,1);ctx.restore()}
  else if(tr==='wipe'){one(ctx,pv,R,pm,1);ctx.save();ctx.beginPath();ctx.rect(x,y,w*e,h);ctx.clip();one(ctx,cur,R,m,1);ctx.restore()}
  else if(tr==='zoom'){one(ctx,pv,R,pm,1);one(ctx,cur,R,[m[0]*(1+(1-e)*.3),m[1],m[2],m[3]],e)}
  else if(tr==='flash'){one(ctx,pv,R,pm,1);one(ctx,cur,R,m,e);ctx.fillStyle='rgba(255,255,255,'+Math.sin(e*Math.PI)*.55+')';ctx.fillRect(x,y,w,h)}
  else{one(ctx,pv,R,pm,1);one(ctx,cur,R,m,e)}}
 else{ctx.save();ctx.translate(ox,oy);one(ctx,cur,R,m,1);ctx.restore()}
 if(M.k==='par'){ctx.globalCompositeOperation='screen';one(ctx,cur,R,[1.34,-m[1]*.8,-m[2]*.8,0],.33);ctx.globalCompositeOperation='source-over'}
 if(e0<1&&(M.in==='fade'||M.in==='flash')){ctx.fillStyle=M.in==='fade'?'#000':'#fff';ctx.globalAlpha=1-e0;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1}
 if(M.g)grade(ctx,R,M.g[0],M.g[1]);if(M.v)M.v.forEach(v=>VGF[v[0]](ctx,R,v[1],v[2]));
 ctx.restore()};
const grade=(ctx,R,k,a)=>{GR[k].forEach(g=>{ctx.globalCompositeOperation=g[0];ctx.globalAlpha=g[2]*a;ctx.fillStyle=g[1];ctx.fillRect(R[0],R[1],R[2],R[3])});ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1};
const fy=(t,p,o)=>{const L=H+160;let y=(p.y+t*o.sp*(48+60*p.sp)*o.d)%L;if(y<0)y+=L;return y-80};
const pc=(o,p)=>o.c[Math.floor(p.v*o.c.length)%o.c.length];
const mkp=(o)=>mk(o.seed,o.n,(r,i)=>({x:r()*W,y:r()*(H+160),s:r(),ph:r()*TAU,sp:.6+r()*.8,v:r(),i}));
function TX(ctx,t,text,o){
 if(!text)return o.yb!=null?o.yb:o.yc!=null?o.yc:o.y;
 o=Object.assign({f:FN.sf,s:54,m:22,w:470,ml:3,x:W/2,y:700,lh:1.2,c:'#fff',sh:'rgba(0,0,0,.8)',sb:14,t0:.4,st:.35,an:'rise',al:'center',cps:14},o);
 text=String(text);if(o.up)text=text.toUpperCase();
 const key=text+'|'+o.f+'|'+o.w+'|'+o.ml+'|'+o.s;let F=FC[key];if(!F){F=fit(ctx,text,o.f,o.w,o.ml,o.s,o.m);FC[key]=F}const L=F.lines,lh=F.size*o.lh,fnt=o.f.replace('$',F.size);
 ctx.save();ctx.font=fnt;ctx.textBaseline='middle';
 let mw=0;L.forEach(l=>{mw=Math.max(mw,ctx.measureText(l).width)});
 const cx=o.x,tot=(L.length-1)*lh,y0=o.yb!=null?o.yb-tot-lh/2:o.yc!=null?o.yc-tot/2:o.y;
 if(o.bk){const a0=easeOut((t-o.t0+.2)/.7);ctx.save();ctx.globalAlpha=a0;ctx.shadowBlur=0;ctx.fillStyle=o.bk;rr(ctx,cx-mw/2-30,y0-lh/2-16,mw+60,tot+lh+32,o.br==null?26:o.br);ctx.fill();if(o.bs){ctx.strokeStyle=o.bs;ctx.lineWidth=2;ctx.stroke()}ctx.restore()}
 if(o.ln){const a0=easeOut((t-o.t0)/.8);ctx.save();ctx.globalAlpha=a0;ctx.fillStyle=o.ln;ctx.fillRect(cx-34*a0,y0-lh/2-14,68*a0,3);ctx.fillRect(cx-34*a0,y0+tot+lh/2+10,68*a0,3);ctx.restore()}
 L.forEach((l,i)=>{
  const ti=t-o.t0-i*o.st,a=easeOut(ti/.9),yy=y0+i*lh,lw=ctx.measureText(l).width;
  ctx.save();ctx.shadowColor=o.sh;ctx.shadowBlur=o.sb;ctx.font=fnt;
  if(o.g){const gg=ctx.createLinearGradient(0,yy-F.size/2,0,yy+F.size/2);gg.addColorStop(0,o.g[0]);gg.addColorStop(1,o.g[1]);ctx.fillStyle=gg}else ctx.fillStyle=o.c;
  ctx.textAlign='center';
  const an=o.an;
  if(an==='rise'){ctx.globalAlpha=a;ctx.fillText(l,cx,yy+(1-a)*26)}
  else if(an==='fade'){ctx.globalAlpha=clamp(ti/1.5);ctx.fillText(l,cx,yy)}
  else if(an==='slide'){ctx.globalAlpha=a;ctx.fillText(l,cx+(1-a)*(i%2?150:-150),yy)}
  else if(an==='pop'){const b=easeOutBack(ti/.7);ctx.globalAlpha=clamp(b);ctx.translate(cx,yy);ctx.scale(Math.max(b,.01),Math.max(b,.01));ctx.fillText(l,0,0)}
  else if(an==='blur'){const d=(1-a)*8;ctx.globalAlpha=a*.4;ctx.fillText(l,cx-d,yy);ctx.fillText(l,cx+d,yy);ctx.fillText(l,cx,yy-d);ctx.globalAlpha=a*.6;ctx.fillText(l,cx,yy)}
  else{ctx.textAlign='left';const x0=cx-lw/2;
   if(an==='type'){let before=0;for(let j=0;j<i;j++)before+=L[j].length+1;const c=Math.floor((t-o.t0)*o.cps)-before;const s=l.slice(0,Math.max(0,Math.min(l.length,c)));ctx.fillText(s,x0,yy);if(c<l.length&&c>=0&&Math.floor(t*3)%2===0){ctx.fillText('|',x0+ctx.measureText(s).width,yy)}else if(i===L.length-1&&c>=l.length&&t<10&&Math.floor(t*2)%2===0){ctx.fillText('|',x0+lw+2,yy)}}
   else if(an==='words'){const ws=l.split(' ');let xx=x0;ws.forEach((wd,j)=>{const aw=easeOut((t-o.t0-i*o.st-j*.2)/.5);ctx.globalAlpha=aw;ctx.fillText(wd,xx,yy+(1-aw)*10);xx+=ctx.measureText(wd+' ').width})}
   else if(an==='scan'){ctx.save();ctx.beginPath();ctx.rect(x0-10,yy-F.size,(lw+20)*easeOut(ti/1.1),F.size*2);ctx.clip();ctx.fillText(l,x0,yy);ctx.restore()}
   else if(an==='kara'){const cyc=L.length*1.7+2,q=((t-o.t0)%cyc+cyc)%cyc;const pr=clamp((q-i*1.7)/1.5);ctx.globalAlpha=.42*clamp(ti/.6);ctx.fillText(l,x0,yy);ctx.globalAlpha=clamp(ti/.6);ctx.save();ctx.beginPath();ctx.rect(x0-4,yy-F.size,lw*pr+4,F.size*2);ctx.clip();ctx.fillStyle=o.hl||'#ffd54a';ctx.fillText(l,x0,yy);ctx.restore()}
   else{ctx.globalAlpha=a;ctx.fillText(l,x0,yy)}}
  ctx.restore()});
 ctx.restore();return y0+tot+lh/2}
const FC={};
const FN={sf:'italic 800 $px '+SERIF,sb:'800 $px '+SANS,sl:'italic 400 $px '+SERIF,mo:'700 $px "Courier New",Courier,monospace',cu:'700 $px "Comic Sans MS","Segoe Print",cursive,'+SANS,hv:'900 $px '+SANS,sr:'700 $px '+SERIF,sn:'300 $px '+SANS,sx:'600 $px '+SANS,si:'italic 600 $px '+SERIF};

const MO={drift:(u,t)=>[1.12,.6*Math.sin(t*.45),.4*Math.cos(t*.37),0]};
const GR={sunrise:[['soft-light','#ff7a30',.55],['screen','#ffb060',.1]]};
const VGF={bot:(ctx,R,a,c)=>{const g=ctx.createLinearGradient(0,R[1]+R[3]*.45,0,R[1]+R[3]);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+','+a*1.3+')');ctx.fillStyle=g;ctx.fillRect(R[0],R[1]+R[3]*.45,R[2],R[3]*.55)},rad:(ctx,R,a,c)=>{const cx=R[0]+R[2]/2,cy=R[1]+R[3]/2,g=ctx.createRadialGradient(cx,cy,R[3]*.28,cx,cy,R[3]*.72);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+','+a+')');ctx.fillStyle=g;ctx.fillRect(R[0],R[1],R[2],R[3])}};
const PKF={balloon:function(ctx,t,a,o){a.forEach(p=>{const y=fy(t,p,o),x=p.x+Math.sin(t*.8+p.ph)*24,r=o.sz*(16+14*p.s),c=pc(o,p);ctx.save();ctx.translate(x,y);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,r*1.25);ctx.quadraticCurveTo(Math.sin(t+p.ph)*10,r*2.2,0,r*3.2);ctx.stroke();ctx.fillStyle='rgba('+c+','+o.a+')';ctx.beginPath();ctx.ellipse(0,0,r*.82,r,0,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(0,r*1.28);ctx.lineTo(-5,r*1.5);ctx.lineTo(5,r*1.5);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(-r*.3,-r*.35,r*.16,r*.3,.5,0,TAU);ctx.fill();ctx.restore()})},spark:function(ctx,t,a,o){ctx.save();a.forEach(p=>{const k=Math.pow(Math.abs(Math.sin(t*p.sp*2+p.ph)),2);const y=fy(t,p,o);ctx.fillStyle='rgb('+pc(o,p)+')';star(ctx,p.x+Math.sin(t*.9+p.ph)*14,y,o.sz*(2.5+5*p.s)*(.5+.6*k),k*o.a)});ctx.restore()}};
const leak=(ctx,t,cols,a)=>{ctx.save();ctx.globalCompositeOperation='lighter';cols.forEach((c,i)=>{const x=W*(.5+.55*Math.sin(t*.33+i*2.1)),y=H*(.35+.3*Math.cos(t*.27+i*1.7)),r=300+60*Math.sin(t*.5+i);const g=ctx.createRadialGradient(x,y,0,x,y,r);const k=a*(.75+.25*Math.sin(t*.8+i*1.3));g.addColorStop(0,'rgba('+c+','+k+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)});ctx.restore()};
const EXF={banner:(ctx,t,S,C,T)=>{const a=easeOutBack((t-.2)/.9);ctx.save();ctx.translate(W/2,C.ex.y||116);ctx.scale(Math.max(a,.01),Math.max(a,.01));ctx.globalAlpha=clamp(a);const w=Math.min(500,40+(C.ex.tx||'').length*27);ctx.fillStyle=C.ex.c1||'#ff3d7f';ctx.beginPath();ctx.moveTo(-w/2-26,-8);ctx.lineTo(-w/2+6,-8);ctx.lineTo(-w/2+6,44);ctx.lineTo(-w/2-26,44);ctx.lineTo(-w/2-4,18);ctx.fill();ctx.beginPath();ctx.moveTo(w/2+26,-8);ctx.lineTo(w/2-6,-8);ctx.lineTo(w/2-6,44);ctx.lineTo(w/2+26,44);ctx.lineTo(w/2+4,18);ctx.fill();ctx.fillStyle=C.ex.c2||'#ff6fa5';rr(ctx,-w/2,-22,w,70,10);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2;rr(ctx,-w/2+6,-16,w-12,58,7);ctx.stroke();ctx.fillStyle='#fff';ctx.font='900 34px '+SANS;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=6;ctx.fillText(C.ex.tx||'',0,14);ctx.restore()},streamers:(ctx,t,S,C,T)=>{ctx.save();const cs=C.ex.cs||['#ff4d8d','#ffd54a','#4dd2ff','#7dff7a','#c06bff'];ctx.lineWidth=5;ctx.lineCap='round';cs.forEach((c,i)=>{const e=easeOut((t-i*.12)/1.1),x=(i+.5)*W/cs.length;ctx.strokeStyle=c;ctx.globalAlpha=.9;ctx.beginPath();for(let y=0;y<=150*e+4;y+=6){const xx=x+Math.sin(y*.06+t*1.4+i)*(10+y*.05);y?ctx.lineTo(xx,y):ctx.moveTo(xx,y)}ctx.stroke()});ctx.restore()}};
const FRF={corner:(ctx,t,F)=>{ctx.save();ctx.globalAlpha=easeOut(t/1.2);ctx.strokeStyle=F.c;ctx.lineWidth=F.lw||3;const m=F.in||26,l=70;[[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]].forEach(q=>{ctx.beginPath();ctx.moveTo(q[0],q[1]+q[3]*l);ctx.lineTo(q[0],q[1]);ctx.lineTo(q[0]+q[2]*l,q[1]);ctx.stroke()});ctx.restore()}};
const C={"m":"full","bg":null,"pn":[{"r":[0,0,540,960,0],"p":{"k":"drift","p":4,"tr":"zoom","in":"spin","g":["sunrise",0.95],"v":[["rad",0.36,"20,0,30"],["bot",0.47,"20,0,30"]]}}],"pt":[{"k":"balloon","n":7,"c":["255,77,141","255,122,168","255,194,217","255,255,255"],"sz":1.04,"a":0.69,"sp":1.1,"d":-1,"seed":488359},{"k":"spark","n":18,"c":["255,213,74","255,236,160","255,170,40","255,255,255"],"sz":0.9,"a":0.51,"sp":0.92,"d":-1,"seed":581422}],"lk":["255,200,90","255,200,90","255,60,140"],"fr":{"k":"corner","c":"#ffffff","lw":2,"gl":8},"ex":[{"k":"banner","tx":"HAPPY BIRTHDAY","c1":"#ff3d7f","c2":"#a06bff","y":116},{"k":"streamers","cs":["#ffd54a","#ffffff","#ff8fc0","#7ad7ff","#ffd54a","#ff8fc0"]}],"tx":{"f":"sf","s":56,"an":"pop","c":"#ffffff","hl":"#ffd54a","ml":4,"w":470,"g":["#ffffff","#7ad7ff"],"sb":18,"yb":820},"nl":{"f":"sb","s":50,"an":"rise","c":"#ffd54a","t0":1.0,"ml":1,"w":470,"sb":12,"g":["#fff6c8","#ffd54a"],"pos":"after"},"lka":0.23,"nm":"Savera Ghubbare Behta"};
const PA=C.pt.map(o=>({o,a:o.k==='ray'||o.k==='mandala'||o.k==='flash'||o.k==='grain'?[]:mkp(o)}));
const NM={name:C.nm};
return function(ctx,t,S){
 const ph=S.photos,tx=S.text||{};
 ctx.save();
 if(C.bg){const a=t*.15,g=ctx.createLinearGradient(W*(.5-.5*Math.cos(a)),0,W*(.5+.5*Math.cos(a)),H);C.bg.forEach((c,i)=>g.addColorStop(i/(C.bg.length-1),c));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);const g2=ctx.createLinearGradient(0,480,0,H);g2.addColorStop(0,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,.38)');ctx.fillStyle=g2;ctx.fillRect(0,480,W,480)}else{ctx.fillStyle='#000';ctx.fillRect(0,0,W,H)}
 C.pn.forEach((p,i)=>{const R=p.r,n=C.pn.length;ctx.save();
  if(p.rot){const cx=R[0]+R[2]/2,cy=R[1]+R[3]/2;ctx.translate(cx,cy);ctx.rotate(p.rot+Math.sin(t*.6+i)*.01);ctx.translate(-cx,-cy)}
  if(p.sh||p.bb){ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=26;ctx.shadowOffsetY=8;ctx.fillStyle='#000';if(p.bb){rr(ctx,p.bb[0],p.bb[1],p.bb[2],p.bb[3],10)}else rr(ctx,R[0],R[1],R[2],R[3],R[4]||0);ctx.fill();ctx.restore()}
  if(p.bb){ctx.fillStyle=p.bgc;rr(ctx,p.bb[0],p.bb[1],p.bb[2],p.bb[3],10);ctx.fill()}
  PL(ctx,t,n>1&&ph.length>=n?[ph[i%ph.length]]:ph,R,p.p);
  if(p.bw){ctx.strokeStyle=p.bd;ctx.lineWidth=p.bw;rr(ctx,R[0],R[1],R[2],R[3],R[4]||0);ctx.stroke()}
  ctx.restore()});
 if(C.m==='split'){}
 if(C.lk)leak(ctx,t,C.lk,C.lka);
 PA.forEach(q=>{const k=q.o.k;ctx.save();PKF[k](ctx,t,q.a,q.o);ctx.restore()});
 if(C.fr)FRF[C.fr.k](ctx,t,C.fr);
 C.ex.forEach(e=>{ctx.save();EXF[e.k](ctx,t,S,{ex:e},NM);ctx.restore()});
 const cp=Object.assign({},C.tx);cp.f=FN[cp.f];
 let by=TX(ctx,t,tx.caption,cp);
 if(C.nl){const nn=Object.assign({},C.nl);nn.f=FN[nn.f];nn.y=by+10+nn.s*.6;nn.x=W/2;TX(ctx,t,tx.name,nn)}
 ctx.restore()}
})(),"bday-048-savera-ghubbare-behta");
