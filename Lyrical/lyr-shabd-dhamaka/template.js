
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
return __vsmH("Lyrical/lyr-shabd-dhamaka/template.js",(function(){
const pal=[['#ff0a54','#fff'],['#ffd60a','#14213d'],['#00b4d8','#fff'],['#7209b7','#ffe14d'],['#06d6a0','#073b4c']];
return function(ctx,t,S){
  const words=(S.text.caption||'').split(/\s+/).filter(Boolean);const n=words.length||1;const D=.65;const k=Math.floor(t/D),lt=t-k*D,i=k%n;const p=pal[k%pal.length];
  ctx.fillStyle=p[0];ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalAlpha=.22;cover(ctx,S.photos[0],0,0,W,H,1.1+.05*Math.sin(t),0,0);ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.12)';for(let j=0;j<8;j++){const a=j/8*TAU+t*.6;ctx.beginPath();ctx.moveTo(W/2,H/2);ctx.arc(W/2,H/2,900,a,a+.2);ctx.closePath();ctx.fill()}
  ctx.textAlign='center';ctx.textBaseline='middle';const w=(words[i]||'').toUpperCase();const f=fit(ctx,w,'900 $px '+SANS,W-70,1,170,40);const sc=easeOutBack(lt/.22);
  ctx.save();ctx.translate(W/2,H/2-20);ctx.rotate(((k%3)-1)*.06);ctx.scale(sc,sc);ctx.font=`900 ${f.size}px ${SANS}`;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillText(w,6,8);ctx.fillStyle=p[1];ctx.fillText(w,0,0);ctx.restore();
  ctx.font=`700 28px ${SANS}`;ctx.fillStyle=p[1];ctx.globalAlpha=.85;for(let j=1;j<=3;j++){const pw=words[(i-j+n*3)%n];if(n>1&&pw)ctx.fillText(pw,W/2,H/2-150-j*44)}ctx.globalAlpha=1;
  ctx.font=`800 28px ${SANS}`;ctx.fillStyle=p[1];ctx.fillText('♪ '+(S.text.name||'')+' ♪',W/2,H-70);
  ctx.fillStyle=p[1];ctx.fillRect(0,H-14,W*((t%(D*n))/(D*n)),8);
}
})(),"lyr-shabd-dhamaka");
