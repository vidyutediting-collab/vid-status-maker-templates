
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
return __vsmH("Sad/sad-rain/template.js",(function(){
const rain=(()=>{const r=rng(88);return Array.from({length:120},()=>({x:r()*(W+200),sp:600+r()*500,ph:r()*H,l:18+r()*30,a:.15+r()*.3}))})();
return function(ctx,t,S){
  ctx.fillStyle='#050a14';ctx.fillRect(0,0,W,H);
  slides(S.photos,t,4,1).forEach(o=>{ctx.save();ctx.globalAlpha=o.a;try{ctx.filter='grayscale(.85) contrast(1.1) brightness(.75)'}catch(e){}cover(ctx,o.img,0,0,W,H,1.05+.1*Math.min(1,o.lt/4),0,Math.sin(o.lt*.4)*.3);ctx.restore()});ctx.filter='none';
  ctx.fillStyle='rgba(20,50,100,.42)';ctx.fillRect(0,0,W,H);
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,5,20,.75)');g.addColorStop(.4,'rgba(0,5,20,.1)');g.addColorStop(1,'rgba(0,5,20,.85)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='#bcd7ff';ctx.lineWidth=1.4;rain.forEach(r=>{const y=((t*r.sp+r.ph)%(H+80))-40;const x=r.x-(y*.18)-60;ctx.globalAlpha=r.a;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-r.l*.18,y+r.l);ctx.stroke()});ctx.globalAlpha=1;
  const fg=ctx.createLinearGradient(0,H*.6,0,H);fg.addColorStop(0,'rgba(120,150,200,0)');fg.addColorStop(1,`rgba(120,150,200,${.2+.08*Math.sin(t*.7)})`);ctx.fillStyle=fg;ctx.fillRect(0,H*.6,W,H*.4);
  const fl=Math.pow(Math.max(0,Math.sin(t*.9+Math.sin(t*3))),40);if(fl>.05){ctx.fillStyle=`rgba(200,220,255,${fl*.28})`;ctx.fillRect(0,0,W,H)}
  vignette(ctx,.55);
  const f=fit(ctx,S.text.caption||'','italic 400 $px '+SERIF,440,3,50,24);ctx.font=`italic 400 ${f.size}px ${SERIF}`;ctx.textAlign='center';ctx.textBaseline='middle';
  const ap=.55+.45*Math.sin(t*.8-1)*.5+.45*easeOut(t/1.5)*.0;const fa=easeOut(t/1.6)*(.8+.2*Math.sin(t*1.2));
  f.lines.forEach((l,i)=>{ctx.globalAlpha=fa;ctx.fillStyle='#e8f0ff';ctx.shadowColor='rgba(120,170,255,.9)';ctx.shadowBlur=18;ctx.fillText(l,W/2,H*.76+Math.sin(t*1.1)*7+i*(f.size+10))});ctx.globalAlpha=1;ctx.shadowBlur=0;
  ctx.font='46px '+SANS;ctx.globalAlpha=.9;ctx.fillText('\uD83D\uDC94',W/2,H*.9+Math.sin(t*2)*4);ctx.globalAlpha=1;
}
})(),"sad-rain");
