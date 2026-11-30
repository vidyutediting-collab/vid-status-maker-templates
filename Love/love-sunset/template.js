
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
return __vsmH("Love/love-sunset/template.js",(function(){
const hs=(()=>{const r=rng(61);return Array.from({length:12},()=>({x:r()*W,sp:40+r()*60,ph:r()*H,s:.4+r()*.8,sw:r()*TAU}))})();
return function(ctx,t,S){
  ctx.fillStyle='#2b0a3d';ctx.fillRect(0,0,W,H);
  slides(S.photos,t,4,.9).forEach(o=>{ctx.globalAlpha=o.a;cover(ctx,o.img,0,0,W,H,1.05+.12*Math.min(1,o.lt/4),lerp(-.4,.4,Math.min(1,o.lt/4)),0)});ctx.globalAlpha=1;
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,94,98,.15)');g.addColorStop(.5,'rgba(255,140,70,.35)');g.addColorStop(1,'rgba(60,10,70,.88)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const sy=560+Math.sin(t*.5)*10;const sg=ctx.createRadialGradient(W/2,sy,5,W/2,sy,260);sg.addColorStop(0,'rgba(255,240,170,.85)');sg.addColorStop(.3,'rgba(255,170,80,.4)');sg.addColorStop(1,'rgba(255,120,60,0)');ctx.fillStyle=sg;ctx.fillRect(0,sy-260,W,520);
  ctx.fillStyle='#ffe8a8';hs.forEach(h=>{const y=H-((t*h.sp+h.ph)%(H+60))+30;ctx.globalAlpha=.55;heartPath(ctx,h.x+Math.sin(t+h.sw)*22,y,h.s);ctx.fill()});ctx.globalAlpha=1;
  ctx.textAlign='center';ctx.textBaseline='middle';const f=fit(ctx,S.text.caption||'','italic 800 $px '+SERIF,470,3,56,26);ctx.font=`italic 800 ${f.size}px ${SERIF}`;ctx.fillStyle='#fff';ctx.shadowColor='rgba(80,0,60,.9)';ctx.shadowBlur=18;
  f.lines.forEach((l,i)=>{const a=easeOut((t-.3-i*.4)/.9);ctx.globalAlpha=a;ctx.fillText(l,W/2,690+(1-a)*26+i*(f.size+6))});ctx.globalAlpha=1;
  ctx.font=`600 30px ${SANS}`;ctx.fillStyle='#ffe8a8';ctx.fillText('— '+(S.text.name||'')+' —',W/2,885);ctx.shadowBlur=0;
}
})(),"love-sunset");
