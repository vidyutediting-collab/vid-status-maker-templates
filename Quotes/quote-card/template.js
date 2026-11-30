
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
return __vsmH("Quotes/quote-card/template.js",(function(){
return function(ctx,t,S){
const __vsmBase=ctx.getTransform();const __vsmClip0=Object.getPrototypeOf(ctx).clip;
ctx.clip=function(){ctx.setTransform(__vsmBase);ctx.beginPath();ctx.rect(0,0,W,H);__vsmClip0.call(ctx);ctx.setTransform(__vsmBase)};
function cover(ctx,src,x,y,w,h,zoom=1,px=0,py=0){const [sw,sh]=srcSize(src);const sc=Math.max(W/sw,H/sh)*(zoom||1);const dw=sw*sc,dh=sh*sc;const dx=(W-dw)/2+(px||0)*(dw-W)/2,dy=(H-dh)/2+(py||0)*(dh-H)/2;ctx.setTransform(__vsmBase);ctx.drawImage(src,dx,dy,dw,dh);ctx.setTransform(__vsmBase)}
  const h=(t*8)%360;const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,`hsl(${265+Math.sin(t*.4)*20},75%,28%)`);g.addColorStop(1,`hsl(${315+Math.sin(t*.5)*25},80%,38%)`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<6;i++){const a=i*1.1+t*.2;ctx.beginPath();ctx.arc(W/2+Math.cos(a)*220,H/2+Math.sin(a*1.3)*320,90+i*18,0,TAU);ctx.fill()}
  ctx.font=`900 300px ${SERIF}`;ctx.fillStyle='rgba(255,255,255,.12)';ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillText('\u201C',20,330);
  const px=W/2,py=190;ctx.save();ctx.beginPath();ctx.arc(px,py,70,0,TAU);ctx.clip();cover(ctx,S.photos[0],px-70,py-70,140,140,1.25,0,-.25);ctx.restore();ctx.save();ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.shadowColor='#ff8aff';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(px,py,72+Math.sin(t*2)*2,0,TAU);ctx.stroke();ctx.restore();
  const q=S.text.caption||'';const f=fit(ctx,q,'italic 700 $px '+SERIF,440,9,46,22);ctx.font=`italic 700 ${f.size}px ${SERIF}`;ctx.textAlign='center';ctx.textBaseline='middle';
  const words=q.split(/\s+/).filter(Boolean);let wc=0;const total=words.length||1;const reveal=clamp(t/Math.max(2.5,total*.28));const showW=Math.floor(reveal*total+.999);
  const lh=f.size*1.28,y0=H*.55-(f.lines.length-1)*lh/2;
  f.lines.forEach((l,i)=>{const ws=l.split(' ');let x=W/2-ctx.measureText(l).width/2;ctx.textAlign='left';ws.forEach(w=>{wc++;const a=wc<=showW?easeOut((reveal*total-(wc-1))/1):0;ctx.globalAlpha=clamp(a);ctx.fillStyle='#fff';ctx.shadowColor='rgba(255,120,255,.6)';ctx.shadowBlur=14;ctx.fillText(w,x,y0+i*lh+(1-clamp(a))*12);x+=ctx.measureText(w+' ').width})});ctx.globalAlpha=1;ctx.shadowBlur=0;
  ctx.textAlign='center';ctx.font=`600 26px ${SANS}`;ctx.fillStyle='#ffd6ff';ctx.globalAlpha=easeOut((t-2)/.8);ctx.fillText(S.text.name||'',W/2,H*.55+f.lines.length*lh/2+60);ctx.globalAlpha=1;
  const w=(t*120)%(W+200)-100;ctx.fillStyle='#fff';ctx.fillRect(0,H-12,W,4);ctx.fillStyle='#ff7be8';ctx.fillRect(0,H-12,W*clamp((t%10)/10),4);
}
})(),"quote-card");
