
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
return __vsmH("Devotional/dev-om-shanti/template.js",(function(){
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  const bg=ctx.createRadialGradient(W/2,400,40,W/2,400,700);bg.addColorStop(0,'#ff9a3c');bg.addColorStop(.5,'#c2410c');bg.addColorStop(1,'#3b0a05');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  const cx=W/2,cy=420;
  for(let ring=0;ring<3;ring++){ctx.save();ctx.translate(cx,cy);ctx.rotate((ring%2?-1:1)*t*.2);const n=16+ring*4,R=210+ring*36;ctx.strokeStyle=`rgba(255,226,140,${.75-ring*.2})`;ctx.lineWidth=2.5;ctx.shadowColor='#ffb347';ctx.shadowBlur=12;for(let i=0;i<n;i++){ctx.save();ctx.rotate(i/n*TAU);ctx.beginPath();ctx.moveTo(R-30,0);ctx.quadraticCurveTo(R,-16,R+30,0);ctx.quadraticCurveTo(R,16,R-30,0);ctx.stroke();ctx.restore()}ctx.restore()}
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,160,0,TAU);ctx.clip();cover(ctx,S.photos[0],cx-160,cy-160,320,320,1.12,0,-.15);ctx.fillStyle='rgba(255,170,60,.16)';ctx.fillRect(0,0,W,H);ctx.restore();
  ctx.save();ctx.strokeStyle='#ffe08a';ctx.lineWidth=7;ctx.shadowColor='#ffb347';ctx.shadowBlur=22+8*Math.sin(t*2);ctx.beginPath();ctx.arc(cx,cy,164,0,TAU);ctx.stroke();ctx.restore();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${96+Math.sin(t*2)*4}px ${SERIF}`;ctx.fillStyle='#fff3c4';ctx.shadowColor='#ffb347';ctx.shadowBlur=30;ctx.fillText('ॐ',W/2,110);
  const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,470,2,60,28);ctx.font=`italic 800 ${f.size}px ${SERIF}`;ctx.fillStyle='#ffe9a8';ctx.shadowBlur=22;
  f.lines.forEach((l,i)=>{ctx.globalAlpha=easeOut((t-.3)/1);ctx.fillText(l,W/2,775+i*(f.size+6))});ctx.font=`600 28px ${SANS}`;ctx.fillStyle='#fff';ctx.shadowBlur=8;ctx.fillText(S.text.name||'',W/2,880);ctx.globalAlpha=1;ctx.shadowBlur=0;
}
})(),"dev-om-shanti");
