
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
st.pick=function(k,i){
var G={f:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],m:[16,17,18,19,20,21,22,23,24,25,26,27,28],c:[29,30,31,32],o:[33,34,35,36,37,38],s:[39,40,41,42,43,44],a:[45,46,47,48,49]},PO={Love:'cfm',Anniversary:'cfm',Attitude:'asm',Friendship:'of',Devotional:'fcm',Festival:'fcm',Birthday:'fcmo',Sad:'sm'};
var pl=[];(PO[k.split('/')[0]]||'fmcoas').split('').forEach(function(g){pl=pl.concat(G[g])});
var hs=0;for(var j=0;j<k.length;j++)hs=(hs*31+k.charCodeAt(j))%100003;
return st.im[pl[(hs*(i+1)+i*7)%pl.length]%st.im.length];
};
st.map=function(k,S){var N=Object.assign({},S);N.photos=S.photos.map(function(p,i){return st.isPh(p)?st.pick(k,i):p});return N};
var cov=function(c,im){var x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);var s=Math.max(c.width/im.width,c.height/im.height);x.drawImage(im,(c.width-im.width*s)/2,(c.height-im.height*s)/2,im.width*s,im.height*s)};
var fin=function(){
st.n++;if(st.n<50)return;
st.im=st.im.filter(Boolean);if(!st.im.length)return;
try{
st.pend.forEach(function(e){e.S.photos.forEach(function(p){st.isPh(p)})});
st.phs.forEach(function(c,i){cov(c,st.im[i%st.im.length])});
st.pend.forEach(function(e){try{var c=e.c;c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.setTransform(e.m);e.d(c,e.t,st.map(e.k,e.S));c.restore()}catch(x){console.log('vsmR',String(x&&x.message))}});
st.pend.forEach(function(e){try{var cv=e.id&&document.querySelector('.card[data-id="'+e.id+'"] canvas');if(cv)cv.getContext('2d').drawImage(e.c.canvas,0,0,cv.width,cv.height)}catch(x){console.log('vsmC',String(x&&x.message))}});
st.pend=[];st.ok=true;
}catch(e){console.log('vsmF',String(e&&e.message))}
};
for(var i=0;i<50;i++)(function(i){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);st.im[i]=c;fin()};im.onerror=fin;im.src='/remote/samples/p'+(i<9?'0':'')+(i+1)+'.jpg'})(i);
}
return function(c,t,S){
st.calls=(st.calls||0)+1;if(S&&S.photos&&st.ok)st.okc=(st.okc||0)+1;
if(!S||!S.photos)return d(c,t,S);
if(!st.ok){if(c.canvas&&c.canvas.width===270)st.pend.push({c:c,m:c.getTransform(),t:t,d:d,k:k,S:S,id:tid});return d(c,t,S)}
return d(c,t,st.map(k,S));
};
});
return __vsmH("Quotes/quote-blackboard/template.js",(function(){
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  ctx.fillStyle='#7a4b21';ctx.fillRect(0,0,W,H);ctx.fillStyle='#1f3b2d';ctx.fillRect(28,28,W-56,H-56);const gr=ctx.createRadialGradient(W/2,H/2,100,W/2,H/2,700);gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=gr;ctx.fillRect(28,28,W-56,H-56);
  ctx.save();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=3;ctx.setLineDash([14,10]);ctx.lineDashOffset=-t*18;rr(ctx,52,52,W-104,H-104,18);ctx.stroke();ctx.restore();
  ctx.save();ctx.translate(W/2,190);ctx.rotate(-.05+Math.sin(t*.8)*.01);ctx.fillStyle='#fffdf5';ctx.fillRect(-90,-90,180,180);ctx.beginPath();ctx.rect(-80,-80,160,160);ctx.clip();cover(ctx,S.photos[0],-80,-80,160,160,1.1,0,-.1);ctx.restore();
  ctx.fillStyle='rgba(250,220,120,.85)';ctx.save();ctx.translate(W/2,98);ctx.rotate(.04);ctx.fillRect(-36,-11,72,24);ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='60px '+SANS;ctx.textAlign='center';ctx.textBaseline='middle';[['★',90,380],['☆',455,330],['✶',470,860],['★',80,850]].forEach(([c,x,y],i)=>{ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t+i)*.3);ctx.globalAlpha=.5+.4*Math.sin(t*2+i);ctx.fillText(c,0,0);ctx.restore()});ctx.globalAlpha=1;
  const rg=rng(Math.floor(t*10)+1);const q=S.text.caption||'';const f=fit(ctx,q,'700 $px "Comic Sans MS","Segoe Print",cursive,'+SERIF.split(',')[0],400,8,44,22);ctx.font=`700 ${f.size}px "Comic Sans MS","Segoe Print",cursive,Georgia,serif`;const lh=f.size*1.3,y0=560-(f.lines.length-1)*lh/2;
  ctx.fillStyle='#f8fafc';ctx.shadowColor='rgba(255,255,255,.45)';ctx.shadowBlur=6;f.lines.forEach((l,i)=>{const e=easeOut((t-.4-i*.4)/.9);ctx.save();ctx.beginPath();ctx.rect(0,y0+i*lh-lh/2,W*e,lh);ctx.clip();ctx.fillText(l,W/2+(rg()-.5)*1.2,y0+i*lh+(rg()-.5)*1.2);ctx.restore()});ctx.shadowBlur=0;
  const ey=y0+f.lines.length*lh;ctx.strokeStyle='#fde68a';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();const wl=200*easeOut((t-1.5)/1);for(let x=0;x<=wl;x+=6){const px=W/2-100+x,py=ey+Math.sin(x*.12)*5;x?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();
  ctx.font=`600 30px ${SANS}`;ctx.fillStyle='#fde68a';ctx.globalAlpha=easeOut((t-2)/.8);ctx.fillText(S.text.name||'',W/2,ey+50);ctx.globalAlpha=1;
}
})(),"quote-blackboard");
