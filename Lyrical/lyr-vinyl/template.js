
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
return __vsmH("Lyrical/lyr-vinyl/template.js",(function(){
const dots=(()=>{const r=rng(31);return Array.from({length:20},()=>({x:r()*W,y:r()*H,s:2+r()*4,ph:r()*TAU}))})();
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  let g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2e1065');g.addColorStop(1,'#0a0a1a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#c4b5fd';dots.forEach(d=>{ctx.globalAlpha=.15+.4*Math.abs(Math.sin(t+d.ph));ctx.beginPath();ctx.arc(d.x,d.y,d.s,0,TAU);ctx.fill()});ctx.globalAlpha=1;
  const cx=W/2,cy=380,R=230;ctx.save();ctx.shadowColor='#7c3aed';ctx.shadowBlur=40;ctx.fillStyle='#111';ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(cx,cy);ctx.rotate(t*1.6);ctx.strokeStyle='rgba(255,255,255,.08)';ctx.lineWidth=1.5;for(let r=110;r<R;r+=9){ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke()}
  ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,0,170,-.5,.4);ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,100,0,TAU);ctx.clip();cover(ctx,S.photos[0],-100,-100,200,200,1.1,0,0);ctx.restore();
  ctx.fillStyle='#e5e7eb';ctx.beginPath();ctx.arc(cx,cy,9,0,TAU);ctx.fill();
  ctx.save();ctx.translate(480,70);ctx.rotate(.45+Math.sin(t*.5)*.02);ctx.strokeStyle='#d1d5db';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,330);ctx.stroke();ctx.fillStyle='#9ca3af';ctx.fillRect(-12,320,24,38);ctx.restore();
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 700 $px '+SERIF,470,3,54,26);ctx.font=`italic 700 ${f.size}px ${SERIF}`;ctx.fillStyle='#fff';ctx.shadowColor='#a78bfa';ctx.shadowBlur=20;
  f.lines.forEach((l,i)=>{const a=easeOut((t-.4-i*.5)/1);ctx.globalAlpha=a;ctx.fillText(l,W/2,740+i*(f.size+8)+(1-a)*16)});ctx.globalAlpha=1;ctx.shadowBlur=0;ctx.font=`600 26px ${SANS}`;ctx.fillStyle='#ddd6fe';ctx.fillText('♫ '+(S.text.name||''),W/2,880);
}
})(),"lyr-vinyl");
