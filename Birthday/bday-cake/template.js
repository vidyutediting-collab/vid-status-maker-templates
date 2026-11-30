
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
return __vsmH("Birthday/bday-cake/template.js",(function(){
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffe0ec');g.addColorStop(1,'#ffc2a8');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const cols=['#ff4d6d','#ffd23f','#3bceac','#4cc9f0','#b967ff'];ctx.strokeStyle='#8a5a44';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,30);ctx.quadraticCurveTo(W/2,110,W,30);ctx.stroke();
  for(let i=0;i<9;i++){const x=30+i*60,y=30+Math.sin(i/8*Math.PI)*40*1.1+10;const sw=Math.sin(t*2+i)*.12;ctx.save();ctx.translate(x,y);ctx.rotate(sw);ctx.fillStyle=cols[i%5];ctx.beginPath();ctx.moveTo(-24,0);ctx.lineTo(24,0);ctx.lineTo(0,52);ctx.closePath();ctx.fill();ctx.restore()}
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 900 $px '+SERIF,480,2,62,30);ctx.font=`italic 900 ${f.size}px ${SERIF}`;const sc=easeOutBack(t/.8);ctx.save();ctx.translate(W/2,190);ctx.scale(sc,sc);
  f.lines.forEach((l,i)=>{ctx.lineWidth=8;ctx.strokeStyle='#fff';ctx.strokeText(l,0,i*(f.size+2));ctx.fillStyle='#e11d48';ctx.fillText(l,0,i*(f.size+2))});ctx.restore();
  const cx=W/2,cy=410;ctx.save();ctx.beginPath();ctx.arc(cx,cy,135,0,TAU);ctx.clip();cover(ctx,S.photos[0],cx-135,cy-135,270,270,1.1+.04*Math.sin(t),0,-.15);ctx.restore();ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.shadowColor='#ff4d6d';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(cx,cy,138,0,TAU);ctx.stroke();ctx.shadowBlur=0;
  const tiers=[[90,740,300,90,'#f9a8d4'],[130,650,280,90,'#fb7185'],[170,570,200,80,'#fde68a']];
  tiers.forEach(([x,y,w,h,c],i)=>{const tw0=w*(1+.0);const lx=W/2-tw0/2;ctx.fillStyle=c;rr(ctx,lx,y,tw0,h,14);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(lx,y+12);for(let k=0;k<=8;k++){ctx.quadraticCurveTo(lx+tw0*(k+.5)/8,y+30+Math.sin(k)*4,lx+tw0*(k+1)/8,y+12)}ctx.lineTo(lx+tw0,y);ctx.lineTo(lx,y);ctx.closePath();ctx.fill()});
  ctx.fillStyle='#e5e7eb';rr(ctx,W/2-190,820,380,18,9);ctx.fill();
  for(let i=0;i<5;i++){const x=W/2-80+i*40,y=545;ctx.fillStyle=cols[i];ctx.fillRect(x-5,y,10,26);const fl=1+Math.sin(t*9+i*2)*.14;const fg2=ctx.createRadialGradient(x,y-14,2,x,y-14,30);fg2.addColorStop(0,'rgba(255,240,150,.95)');fg2.addColorStop(1,'rgba(255,150,0,0)');ctx.fillStyle=fg2;ctx.fillRect(x-32,y-46,64,64);ctx.fillStyle='#ffc933';ctx.beginPath();ctx.ellipse(x,y-12,5*fl,13*fl,0,0,TAU);ctx.fill()}
  ctx.font=`700 38px ${SANS}`;ctx.fillStyle='#9d174d';ctx.fillText('✨ '+(S.text.name||'')+' ✨',W/2,895+Math.sin(t*2)*4);
}
})(),"bday-cake");
